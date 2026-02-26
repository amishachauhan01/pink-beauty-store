import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [activeTab, setActiveTab] = useState("contacts");

  const [contacts, setContacts] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [viewOrder, setViewOrder] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "dresses",
    price: "",
    salePrice: "",
    description: "",
    image: null,
  });
  const [editingId, setEditingId] = useState(null);

  /* ================= AUTH ================= */

  const checkAuth = useCallback(() => {
    if (!token) {
      navigate("/account");
      return false;
    }
    return true;
  }, [token, navigate]);

  /* ================= FETCH ================= */

  const fetchContacts = useCallback(async () => {
    if (!checkAuth()) return;
    const res = await fetch("http://localhost:5000/api/contact", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setContacts(await res.json());
  }, [token, checkAuth]);

  const fetchProducts = useCallback(async () => {
    if (!checkAuth()) return;
    const res = await fetch("http://localhost:5000/api/products", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setProducts(await res.json());
  }, [token, checkAuth]);

  const fetchUsers = useCallback(async () => {
    if (!checkAuth()) return;
    const res = await fetch("http://localhost:5000/api/auth/users", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setUsers(await res.json());
  }, [token, checkAuth]);

  const fetchOrders = useCallback(async () => {
    if (!checkAuth()) return;
    const res = await fetch("http://localhost:5000/api/orders", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setOrders(await res.json());
  }, [token, checkAuth]);

  useEffect(() => {
    fetchContacts();
    fetchProducts();
    fetchUsers();
    fetchOrders();
  }, [fetchContacts, fetchProducts, fetchUsers, fetchOrders]);

  /* ================= DELETE ================= */

  const del = async (url, reload) => {
    await fetch(url, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    reload();
  };

  /* ================= PRODUCT FORM ================= */

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) setFormData(p => ({ ...p, image: files[0] }));
    else setFormData(p => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!checkAuth()) return;

    const fd = new FormData();
    Object.entries(formData).forEach(([k, v]) => v && fd.append(k, v));

    const url = editingId
      ? `http://localhost:5000/api/products/${editingId}`
      : "http://localhost:5000/api/products";

    const res = await fetch(url, {
      method: editingId ? "PUT" : "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: fd,
    });

    const data = await res.json();
    if (!res.ok) return alert(data.message || "Failed");

    alert(editingId ? "Updated" : "Added");
    setEditingId(null);
    setFormData({
      name: "", category: "dresses", price: "",
      salePrice: "", description: "", image: null
    });
    fetchProducts();
  };

  const startEdit = (p) => {
    setEditingId(p._id);
    setFormData({
      name: p.name,
      category: p.category,
      price: p.price,
      salePrice: p.salePrice,
      description: p.description,
      image: null
    });
    setActiveTab("products");
  };

  /* ================= UI ================= */

  return (
    <div className="wrap">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>Admin Panel</h2>
        {["contacts","products","users","orders"].map(tab => (
          <button
            key={tab}
            className={activeTab===tab ? "side active":"side"}
            onClick={()=>setActiveTab(tab)}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </aside>

      {/* MAIN */}
      <main className="main">

        {/* CONTACTS */}
        {activeTab==="contacts" && (
          <Section title="Contacts">
            <Table headers={["Name","Email","Message","Action"]}>
              {contacts.map(c=>(
                <tr key={c._id}>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.message}</td>
                  <td>
                    <button className="btn danger"
                      onClick={()=>del(`http://localhost:5000/api/contact/${c._id}`, fetchContacts)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </Table>
          </Section>
        )}

        {/* PRODUCTS */}
        {activeTab==="products" && (
          <Section title="Products">

            {/* PRODUCT FORM — CLEAN CARD UI */}
            <form onSubmit={handleSubmit} className="productCard">
              <h3>{editingId?"Edit":"Add"} Product</h3>

              <div className="grid2">
                <input name="name" placeholder="Name"
                  value={formData.name} onChange={handleChange} required />

                <select name="category"
                  value={formData.category} onChange={handleChange}>
                  <option>dresses</option>
                  <option>tops</option>
                  <option>clothing</option>
                  <option>beauty</option>
                  <option>look</option>
                </select>

                <input name="price" type="number"
                  placeholder="Original Price"
                  value={formData.price} onChange={handleChange} required />

                <input name="salePrice" type="number"
                  placeholder="Sale Price"
                  value={formData.salePrice} onChange={handleChange} required />
              </div>

              <textarea name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange} required />

              <input type="file" name="image" onChange={handleChange} />

              <div className="row">
                <button className="btn primary">
                  {editingId?"Update":"Add"} Product
                </button>

                {editingId && (
                  <button type="button"
                    className="btn gray"
                    onClick={()=>{
                      setEditingId(null);
                      setFormData({
                        name:"",category:"dresses",price:"",
                        salePrice:"",description:"",image:null
                      });
                    }}>
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <Table headers={["Image","Name","Price","Category","Action"]}>
              {products.map(p=>(
                <tr key={p._id}>
                  <td>
                    <img src={`http://localhost:5000${p.image}`}
                         alt={p.name} width="60"/>
                  </td>
                  <td>{p.name}</td>
                  <td>₹{p.salePrice}</td>
                  <td>{p.category}</td>
                  <td>
                    <button className="btn success"
                      onClick={()=>startEdit(p)}>Edit</button>
                    <button className="btn danger"
                      onClick={()=>del(`http://localhost:5000/api/products/${p._id}`, fetchProducts)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </Table>

          </Section>
        )}

        {/* USERS */}
        {activeTab==="users" && (
          <Section title="Users">
            <Table headers={["Name","Email","Role","Action"]}>
              {users.map(u=>(
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>
                    <button className="btn danger"
                      onClick={()=>del(`http://localhost:5000/api/auth/users/${u._id}`, fetchUsers)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </Table>
          </Section>
        )}

        {/* ORDERS — ADDRESS INCLUDED */}
        {activeTab==="orders" && (
          <Section title="Orders">
            <Table headers={["ID","User","Total","Status","Date","Address","Action"]}>
              {orders.map(o=>(
                <tr key={o._id}>
                  <td>{o._id}</td>
                  <td>{o.userName || "Guest"}</td>
                  <td>₹{o.totalAmount}</td>
                  <td>
                    <select value={o.status}
                      onChange={async e=>{
                        const s=e.target.value;
                        await fetch(`http://localhost:5000/api/orders/${o._id}`,{
                          method:"PUT",
                          headers:{
                            "Content-Type":"application/json",
                            Authorization:`Bearer ${token}`
                          },
                          body:JSON.stringify({status:s})
                        });
                        setOrders(p=>p.map(x=>x._id===o._id?{...x,status:s}:x));
                      }}>
                      <option>Pending</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>
                  </td>
                  <td>{new Date(o.createdAt).toLocaleString()}</td>
                  <td>
                    {o.address &&
                      `${o.address.house}, ${o.address.area}, ${o.address.city} - ${o.address.pincode}`
                    }
                  </td>
                  <td>
                    <button className="btn primary"
                      onClick={()=>setViewOrder(o)}>View</button>
                    <button className="btn danger"
                      onClick={()=>del(`http://localhost:5000/api/orders/${o._id}`, fetchOrders)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </Table>
          </Section>
        )}

      </main>

      {/* ORDER MODAL — FULL ADDRESS */}
      {viewOrder && (
        <div className="modalBg">
          <div className="modal">
            <h3>Order Details</h3>
            <p><b>ID:</b> {viewOrder._id}</p>
            <p><b>User:</b> {viewOrder.userName}</p>
            <p><b>Total:</b> ₹{viewOrder.totalAmount}</p>

            <h4>Products</h4>
            {viewOrder.products.map((p,i)=>(
              <div key={i}>{p.name} x {p.qty}</div>
            ))}

            {viewOrder.address && (
              <>
                <h4>Address</h4>
                <p>{viewOrder.address.fullName}</p>
                <p>{viewOrder.address.phone}</p>
                <p>{viewOrder.address.house}, {viewOrder.address.area}</p>
                <p>{viewOrder.address.city} {viewOrder.address.pincode}</p>
              </>
            )}

            <button className="btn primary"
              onClick={()=>setViewOrder(null)}>Close</button>
          </div>
        </div>
      )}

      {/* STYLES */}
      <style>{`
      .wrap{display:flex;font-family:Arial}
      .sidebar{width:230px;background:#111;color:#fff;padding:20px}
      .side{width:100%;padding:12px;margin:8px 0;border:none;border-radius:8px;background:#222;color:#fff}
      .side.active{background:#e91e63}
      .main{flex:1;padding:30px;background:#f5f6fa}
      .section{background:#fff;padding:20px;border-radius:16px;margin-bottom:25px}
      table{width:100%;border-collapse:collapse}
      th,td{padding:10px;border-bottom:1px solid #eee;text-align:left}
      .productCard{background:#fff;padding:20px;border-radius:16px;margin-bottom:20px;box-shadow:0 4px 12px rgba(0,0,0,.06)}
      .grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
      input,select,textarea{padding:10px;border:1px solid #ccc;border-radius:8px;width:100%}
      textarea{height:80px}
      .row{display:flex;gap:10px;margin-top:10px}
      .btn{padding:8px 14px;border:none;border-radius:8px;color:#fff;cursor:pointer}
      .primary{background:#2196f3}
      .danger{background:#e53935}
      .success{background:#4caf50}
      .gray{background:#777}
      .modalBg{position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center}
      .modal{background:#fff;padding:20px;border-radius:12px;width:400px}
      `}</style>

    </div>
  );
}

/* helpers */
function Section({title,children}) {
  return <div className="section"><h3>{title}</h3>{children}</div>;
}
function Table({headers,children}) {
  return (
    <table>
      <thead><tr>{headers.map(h=><th key={h}>{h}</th>)}</tr></thead>
      <tbody>{children}</tbody>
    </table>
  );
}
