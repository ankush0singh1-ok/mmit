import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const API = 'https://api-pl5i.onrender.com/api';

const css = `
.ad { background: radial-gradient(circle at 10% 12%, #bcd4ff 0 110px, transparent 280px),
  radial-gradient(circle at 90% 45%, #d9c8ff 0 120px, transparent 300px),
  radial-gradient(circle at 25% 88%, #ffe3b0 0 100px, transparent 270px), #f4f6fb; }
.ad-card { position: relative; overflow: hidden; isolation: isolate; border-radius: 32px;
  background: rgba(255,255,255,.4); border: 1px solid #fff;
  -webkit-backdrop-filter: blur(14px) saturate(1.6); backdrop-filter: blur(14px) saturate(1.6);
  box-shadow: inset 2px 2px 3px #fff, inset -10px -10px 22px rgba(255,255,255,.5), 0 14px 34px rgba(30,40,90,.15); }
.ad-card::after { content: ""; position: absolute; inset: -40%; z-index: -1; pointer-events: none;
  background: radial-gradient(circle, rgba(255,255,255,.9), transparent 28%);
  animation: ad-live 8s ease-in-out infinite alternate; }
@keyframes ad-live { from { transform: translate(-25%,-18%); } to { transform: translate(25%,18%); } }
.ad .form-control, .ad .form-select, .ad .ad-glass { background-color: rgba(255,255,255,.55);
  border: 1px solid #fff; border-radius: 18px; box-shadow: inset 1px 1px 3px rgba(30,40,90,.12); }
.ad .btn { border-radius: 99px; }
.ad .table { --bs-table-bg: transparent; }
.ad-drop { cursor: pointer; min-height: 150px; border: 2px dashed #8a93b8 !important; }
.ad-drop.active { border-color: #ffc107 !important; background-color: rgba(255,193,7,.15) !important; }
@media (prefers-reduced-motion: reduce) { .ad-card::after { animation: none; } }
`;

const AdminDashboard = () => {
  const [adminData, setAdminData] = useState(null);
  const [newsItems, setNewsItems] = useState([]);
  const [facultyList, setFacultyList] = useState([]);
  const [formData, setFormData] = useState({ date: '', text: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [uploadMethod, setUploadMethod] = useState('file');
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    if (!token || !userStr) {
      navigate('/admin/login');
      return;
    }
    const user = JSON.parse(userStr);
    if (user.role !== 'admin') {
      navigate('/admin/login');
      return;
    }
    setAdminData(user);
    fetchNews();
    fetchFaculties();
  }, [navigate]);

  const fetchNews = async () => {
    try {
      const res = await fetch(`${API}/news`);
      if (res.ok) setNewsItems(await res.json());
    } catch (error) {
      console.error("Failed to fetch news:", error);
    }
  };

  const fetchFaculties = async () => {
    try {
      const res = await fetch(`${API}/faculty`);
      if (res.ok) setFacultyList(await res.json());
    } catch (error) {
      console.error("Failed to fetch faculty:", error);
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleUpload = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });
    try {
      const res = await fetch(`${API}/news`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!res.ok) throw new Error('Failed to publish announcement.');
      setMessage({ type: 'success', text: 'Announcement published successfully!' });
      setFormData({ date: '', text: '' });
      fetchNews();
    } catch (error) {
      setMessage({ type: 'danger', text: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteNews = async (id) => {
    if (!window.confirm("Are you sure you want to delete this announcement?")) return;
    try {
      const res = await fetch(`${API}/news/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete announcement.');
      fetchNews();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDeleteFaculty = async (id) => {
    if (!window.confirm("CRITICAL WARNING: Are you sure you want to permanently delete this faculty account?")) return;
    try {
      const res = await fetch(`${API}/faculty/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete faculty member.');
      fetchFaculties();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/admin/login');
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleFileSelect = (file) => {
    if (!file) return;
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    handleFileSelect(e.dataTransfer.files?.[0]);
  };

  const handleGallerySubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.elements.title.value;
    const category = form.elements.category.value;
    let imageUrl = "";
    try {
      if (uploadMethod === 'file') {
        if (!selectedFile) return alert("Please select or drag an image first!");
        const cloudData = new FormData();
        cloudData.append('file', selectedFile);
        cloudData.append('upload_preset', 'galleries');
        const cloudRes = await fetch('https://api.cloudinary.com/v1_1/fcczl5dz/image/upload', {
          method: 'POST',
          body: cloudData
        });
        const cloudJson = await cloudRes.json();
        if (!cloudJson.secure_url) throw new Error("Failed to generate permanent cloud link.");
        imageUrl = cloudJson.secure_url;
      } else {
        imageUrl = form.elements.imageUrl.value;
        if (!imageUrl) return alert("Please enter an image URL!");
      }

      const res = await fetch(`${API}/gallery`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, category, imageUrl })
      });
      if (res.ok) {
        alert('Image successfully uploaded to the MMIT gallery!');
        form.reset();
        setSelectedFile(null);
        setPreviewUrl(null);
      } else {
        const errorData = await res.json();
        alert(`Upload failed: ${errorData.message}`);
      }
    } catch (error) {
      console.error("Network error:", error);
      alert('Upload failed. Check your network or cloud credentials.');
    }
  };

  if (!adminData) return null;

  return (
    <section className="py-5 min-vh-100 ad">
      <style>{css}</style>
      <div className="container px-3 px-md-4">

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-5">
          <div>
            <h1 className="fw-bold text-dark custom-heading m-0">ADMIN <span className="text-warning">CONTROL PANEL</span></h1>
            <p className="text-muted mt-2 mb-0">System Administrator: <strong>{adminData.fullName}</strong></p>
          </div>
          <button onClick={handleLogout} className="btn btn-outline-dark fw-bold px-4 mt-3 mt-md-0">Secure Logout</button>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-12 col-lg-5">
            <div className="ad-card h-100 p-4 p-md-5">
              <h4 className="fw-bold text-dark mb-4">Post Announcement</h4>
              {message.text && (
                <div className={`alert alert-${message.type} py-2 text-center small`} role="alert">{message.text}</div>
              )}
              <form onSubmit={handleUpload}>
                <label className="form-label text-muted fw-bold small">Display Date</label>
                <input type="text" name="date" className="form-control p-3 mb-3" placeholder="e.g. Aug 25, 2026" value={formData.date} onChange={handleChange} required />
                <label className="form-label text-muted fw-bold small">Announcement Text</label>
                <textarea name="text" className="form-control p-3 mb-4" placeholder="Write the news update here..." rows="4" value={formData.text} onChange={handleChange} required></textarea>
                <button type="submit" className="btn btn-warning w-100 fw-bold py-3" disabled={isLoading}>
                  {isLoading ? 'PUBLISHING...' : 'PUBLISH TO FRONTEND'}
                </button>
              </form>
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <div className="ad-card h-100 p-4 p-md-5">
              <h4 className="fw-bold text-dark mb-4 border-bottom pb-3">Live Announcements</h4>
              <div className="overflow-auto p-1" style={{ maxHeight: '400px' }}>
                {newsItems.length === 0 ? (
                  <p className="text-muted text-center py-4">No announcements uploaded yet.</p>
                ) : (
                  newsItems.map((item) => (
                    <div key={item._id} className="ad-glass p-3 mb-3 d-flex justify-content-between align-items-start">
                      <div>
                        <span className="badge rounded-pill bg-warning text-dark mb-2">{item.date}</span>
                        <p className="text-dark mb-0 fw-medium small">{item.text}</p>
                      </div>
                      <button onClick={() => handleDeleteNews(item._id)} className="btn btn-sm btn-outline-danger border-0 ms-3 flex-shrink-0">Delete</button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="ad-card p-4 p-md-5 mb-5">
          <h4 className="fw-bold text-dark mb-4 border-bottom pb-3">Manage Faculty Accounts</h4>
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Employee ID</th>
                  <th>Department</th>
                  <th>Email</th>
                  <th className="text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {facultyList.length === 0 ? (
                  <tr><td colSpan="5" className="text-center py-4 text-muted">No faculty accounts found.</td></tr>
                ) : (
                  facultyList.map((f) => (
                    <tr key={f._id}>
                      <td className="fw-bold">{f.fullName}</td>
                      <td><span className="badge bg-secondary">{f.employeeId}</span></td>
                      <td>{f.department || 'N/A'}</td>
                      <td>{f.email}</td>
                      <td className="text-end">
                        <button onClick={() => handleDeleteFaculty(f._id)} className="btn btn-sm btn-danger fw-bold px-3">Remove</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="ad-card p-4 p-md-5 mb-5">
          <h4 className="fw-bold text-dark mb-4 border-bottom pb-3">Upload Gallery Image</h4>
          <div className="d-flex flex-wrap gap-2 mb-4">
            <button type="button" className={`btn fw-bold px-4 ${uploadMethod === 'file' ? 'btn-warning' : 'btn-outline-secondary'}`} onClick={() => setUploadMethod('file')}>
              <i className="bi bi-upload me-2"></i>Drag & Drop File
            </button>
            <button type="button" className={`btn fw-bold px-4 ${uploadMethod === 'url' ? 'btn-warning' : 'btn-outline-secondary'}`} onClick={() => setUploadMethod('url')}>
              <i className="bi bi-link-45deg me-2"></i>Direct URL
            </button>
          </div>

          <form onSubmit={handleGallerySubmit}>
            <div className="row g-4 mb-4">
              <div className="col-md-6">
                <label className="form-label text-muted fw-bold small">Image Title</label>
                <input type="text" name="title" className="form-control p-3 mb-3" placeholder="e.g. Volleyball Match" required />
                <label className="form-label text-muted fw-bold small">Category</label>
                <select name="category" className="form-select p-3 text-muted" required>
                  <option value="">Select Category...</option>
                  <option value="Campus">Campus</option>
                  <option value="Events">Events</option>
                  <option value="Labs">Labs</option>
                  <option value="Sports">Sports</option>
                  <option value="Nature & Flora">Nature & Flora</option>
                </select>
              </div>

              <div className="col-md-6">
                {uploadMethod === 'file' ? (
                  <>
                    <label className="form-label text-muted fw-bold small">Image File</label>
                    <div
                      className={`ad-glass ad-drop p-4 text-center d-flex flex-column justify-content-center align-items-center ${dragActive ? 'active' : ''}`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current.click()}
                    >
                      <input type="file" ref={fileInputRef} onChange={(e) => handleFileSelect(e.target.files?.[0])} accept="image/*" className="d-none" />
                      {previewUrl ? (
                        <>
                          <img src={previewUrl} alt="Preview" className="img-fluid rounded shadow-sm" style={{ maxHeight: '120px' }} />
                          <div className="mt-2 text-success small fw-bold"><i className="bi bi-check-circle me-1"></i>File Selected</div>
                        </>
                      ) : (
                        <p className="m-0 text-muted small fw-medium">⬆ Drag & drop your shot here, or click to browse</p>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <label className="form-label text-muted fw-bold small">Direct Link</label>
                    <input type="url" name="imageUrl" className="form-control p-3" placeholder="https://example.com/image.jpg" />
                    <p className="text-muted small mt-2"><i className="bi bi-info-circle me-1"></i>Ensure the URL points directly to an image file (.jpg, .png, etc.)</p>
                  </>
                )}
              </div>
            </div>
            <button type="submit" className="btn btn-warning fw-bold py-3 px-5 w-100">PUBLISH TO GALLERY</button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default AdminDashboard;export default AdminDashboard;
