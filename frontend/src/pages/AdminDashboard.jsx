import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  Users,
  Home,
  MessageSquare,
  LogOut,
  Trash2,
  RefreshCw,
  Search,
  Building2,
  UserCheck,
} from "lucide-react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview"); // overview | rooms | users | enquiries
  const [stats, setStats] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [users, setUsers] = useState({ owners: [], students: [] });
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const token = sessionStorage.getItem("admin_token");
  const adminEmail = sessionStorage.getItem("admin_email") || "Admin";

  const authHeader = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin_token");
    sessionStorage.removeItem("admin_email");
    navigate("/admin/login");
  };

  const fetchData = async () => {
    try {
      const [statsRes, roomsRes, usersRes, enquiriesRes] = await Promise.all([
        axios.get(`${import.meta.env.VITE_API_URL}/admin/stats`, authHeader),
        axios.get(`${import.meta.env.VITE_API_URL}/admin/rooms`, authHeader),
        axios.get(`${import.meta.env.VITE_API_URL}/admin/users`, authHeader),
        axios.get(`${import.meta.env.VITE_API_URL}/admin/enquiries`, authHeader),
      ]);

      setStats(statsRes.data);
      setRooms(roomsRes.data.rooms || []);
      setUsers(usersRes.data);
      setEnquiries(enquiriesRes.data.enquiries || []);
    } catch (err) {
      if (err.response?.status === 401) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    async function init() {
      try {
        const [statsRes, roomsRes, usersRes, enquiriesRes] = await Promise.all([
          axios.get(`${import.meta.env.VITE_API_URL}/admin/stats`, authHeader),
          axios.get(`${import.meta.env.VITE_API_URL}/admin/rooms`, authHeader),
          axios.get(`${import.meta.env.VITE_API_URL}/admin/users`, authHeader),
          axios.get(`${import.meta.env.VITE_API_URL}/admin/enquiries`, authHeader),
        ]);
        if (!ignore) {
          setStats(statsRes.data);
          setRooms(roomsRes.data.rooms || []);
          setUsers(usersRes.data);
          setEnquiries(enquiriesRes.data.enquiries || []);
          setLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          setLoading(false);
          if (err.response?.status === 401) {
            handleLogout();
          }
        }
      }
    }
    init();
    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDeleteRoom = async (roomId) => {
    if (!window.confirm(`Are you sure you want to permanently delete Room #${roomId}?`)) {
      return;
    }
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/admin/rooms/${roomId}`, authHeader);
      setRooms((prev) => prev.filter((r) => r.id !== roomId));
      alert(`Room #${roomId} deleted successfully.`);
    } catch {
      alert("Failed to delete room.");
    }
  };

  const filteredRooms = rooms.filter(
    (r) =>
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.owner_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="admin-dashboard-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <ShieldCheck size={22} />
          <span>Admin Oversight</span>
        </div>
        <p className="admin-user-tag">{adminEmail}</p>

        <nav className="admin-nav">
          <button
            type="button"
            className={`admin-nav-item ${activeTab === "overview" ? "is-active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            <ShieldCheck size={16} /> Overview
          </button>
          <button
            type="button"
            className={`admin-nav-item ${activeTab === "rooms" ? "is-active" : ""}`}
            onClick={() => setActiveTab("rooms")}
          >
            <Home size={16} /> All Rooms ({rooms.length})
          </button>
          <button
            type="button"
            className={`admin-nav-item ${activeTab === "users" ? "is-active" : ""}`}
            onClick={() => setActiveTab("users")}
          >
            <Users size={16} /> Users ({users.owners.length + users.students.length})
          </button>
          <button
            type="button"
            className={`admin-nav-item ${activeTab === "enquiries" ? "is-active" : ""}`}
            onClick={() => setActiveTab("enquiries")}
          >
            <MessageSquare size={16} /> Enquiries ({enquiries.length})
          </button>
        </nav>

        <div className="admin-sidebar-bottom">
          <button type="button" className="admin-logout-btn" onClick={handleLogout}>
            <LogOut size={15} /> Exit Console
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="admin-main">
        <header className="admin-topbar">
          <div className="admin-page-title">
            <h1>Platform Administration</h1>
            <p>Live health, records, and activity across RoomRentFinder</p>
          </div>
          <button type="button" className="admin-refresh-btn" onClick={fetchData} disabled={loading}>
            <RefreshCw size={14} className={loading ? "is-spinning" : ""} /> Refresh Data
          </button>
        </header>

        {loading ? (
          <div className="admin-loading-state">
            <RefreshCw size={24} className="is-spinning" />
            <p>Fetching platform records...</p>
          </div>
        ) : (
          <div className="admin-content-body">
            {/* TAB: OVERVIEW */}
            {activeTab === "overview" && stats && (
              <div className="admin-tab-view">
                <div className="admin-stats-grid">
                  <div className="admin-stat-card">
                    <span className="stat-label">Total Rooms</span>
                    <strong className="stat-number">{stats.total_rooms}</strong>
                    <span className="stat-note">Live in directory</span>
                  </div>
                  <div className="admin-stat-card">
                    <span className="stat-label">Property Owners</span>
                    <strong className="stat-number">{stats.total_owners}</strong>
                    <span className="stat-note">Registered hosts</span>
                  </div>
                  <div className="admin-stat-card">
                    <span className="stat-label">Renters / Students</span>
                    <strong className="stat-number">{stats.total_students}</strong>
                    <span className="stat-note">Verified seekers</span>
                  </div>
                  <div className="admin-stat-card">
                    <span className="stat-label">Total Enquiries</span>
                    <strong className="stat-number">{stats.total_enquiries}</strong>
                    <span className="stat-note">
                      {stats.pending_enquiries} pending &bull; {stats.accepted_enquiries} accepted
                    </span>
                  </div>
                </div>

                <div className="admin-card-section">
                  <h2>Recent Platform Activity</h2>
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Renter</th>
                          <th>Property</th>
                          <th>Owner</th>
                          <th>Status</th>
                          <th>Message Preview</th>
                        </tr>
                      </thead>
                      <tbody>
                        {enquiries.slice(0, 5).map((e) => (
                          <tr key={e.id}>
                            <td>
                              <strong>{e.renter_name}</strong>
                              <br />
                              <small>{e.renter_email}</small>
                            </td>
                            <td>{e.room_title}</td>
                            <td>{e.owner_name}</td>
                            <td>
                              <span className={`admin-status-badge is-${e.status.toLowerCase()}`}>
                                {e.status}
                              </span>
                            </td>
                            <td className="admin-msg-cell">
                              "{e.message?.slice(0, 50)}..."
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: ALL ROOMS */}
            {activeTab === "rooms" && (
              <div className="admin-tab-view">
                <div className="admin-search-bar">
                  <Search size={16} />
                  <input
                    type="text"
                    placeholder="Search rooms by title, location, or owner..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Listing Title</th>
                        <th>Location</th>
                        <th>Rent</th>
                        <th>Availability</th>
                        <th>Owner Info</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRooms.map((r) => (
                        <tr key={r.id}>
                          <td>#{r.id}</td>
                          <td>
                            <strong>{r.title}</strong>
                            <br />
                            <small>{r.image_count} photos</small>
                          </td>
                          <td>{r.location}</td>
                          <td>₹{Number(r.rent).toLocaleString("en-IN")}/mo</td>
                          <td>
                            {r.available_rooms} / {r.total_rooms} available
                          </td>
                          <td>
                            <strong>{r.owner_name}</strong>
                            <br />
                            <small>{r.owner_email}</small>
                          </td>
                          <td>
                            <button
                              type="button"
                              className="admin-delete-btn"
                              onClick={() => handleDeleteRoom(r.id)}
                              title="Delete Listing"
                            >
                              <Trash2 size={15} /> Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB: USERS */}
            {activeTab === "users" && (
              <div className="admin-tab-view">
                <div className="admin-users-split">
                  <div className="admin-card-section">
                    <h3>
                      <Building2 size={17} /> Property Owners ({users.owners.length})
                    </h3>
                    <div className="admin-table-wrap">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Listings</th>
                          </tr>
                        </thead>
                        <tbody>
                          {users.owners.map((o) => (
                            <tr key={o.id}>
                              <td><strong>{o.name}</strong></td>
                              <td>{o.email}</td>
                              <td>{o.phone}</td>
                              <td>{o.room_count} rooms</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="admin-card-section">
                    <h3>
                      <UserCheck size={17} /> Renters / Students ({users.students.length})
                    </h3>
                    <div className="admin-table-wrap">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                          </tr>
                        </thead>
                        <tbody>
                          {users.students.map((s) => (
                            <tr key={s.id}>
                              <td><strong>{s.name}</strong></td>
                              <td>{s.email}</td>
                              <td>{s.phone}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: ENQUIRIES */}
            {activeTab === "enquiries" && (
              <div className="admin-tab-view">
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Status</th>
                        <th>Renter</th>
                        <th>Room</th>
                        <th>Owner</th>
                        <th>Message</th>
                      </tr>
                    </thead>
                    <tbody>
                      {enquiries.map((e) => (
                        <tr key={e.id}>
                          <td>#{e.id}</td>
                          <td>
                            <span className={`admin-status-badge is-${e.status.toLowerCase()}`}>
                              {e.status}
                            </span>
                          </td>
                          <td>
                            <strong>{e.renter_name}</strong>
                            <br />
                            <small>{e.renter_email} &bull; {e.renter_phone}</small>
                          </td>
                          <td>{e.room_title}</td>
                          <td>
                            <strong>{e.owner_name}</strong>
                            <br />
                            <small>{e.owner_email}</small>
                          </td>
                          <td className="admin-msg-cell">"{e.message}"</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
