import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Address.css";

/* ✅ TOKEN → USER ID */
function getUserIdFromToken() {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.id || payload.userId || payload._id;
  } catch {
    return null;
  }
}

export default function Address() {
  const navigate = useNavigate();
  const userId = getUserIdFromToken();

  const [savedAddress, setSavedAddress] = useState(null);
  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    pincode: "",
    city: "",
    state: "",
    house: "",
    area: "",
    landmark: "",
  });

  /* ✅ LOAD USER ADDRESS */
  useEffect(() => {
    if (!userId) {
      navigate("/account");
      return;
    }

    const addr = JSON.parse(localStorage.getItem(`address_${userId}`));
    if (addr) setSavedAddress(addr);
  }, [userId, navigate]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* ✅ SAVE ADDRESS */
  const saveAddress = (e) => {
    e.preventDefault();

    // save user specific
    localStorage.setItem(
      `address_${userId}`,
      JSON.stringify(form)
    );

    // ⭐ selected address for order
    localStorage.setItem(
      "selectedAddress",
      JSON.stringify(form)
    );

    setSavedAddress(form);
    setEditing(false);

    // go checkout
    navigate("/checkout");
  };

  /* ✅ CONTINUE WITH SAVED ADDRESS */
  const continueHandler = () => {
    localStorage.setItem(
      "selectedAddress",
      JSON.stringify(savedAddress)
    );

    navigate("/checkout");
  };

  return (
    <div className="address-root">
      <h2 className="address-title">Delivery Address</h2>

      {/* ✅ SAVED ADDRESS CARD */}
      {savedAddress && !editing && (
        <div className="saved-card">
          <p className="label-primary">
            {savedAddress.fullName} · {savedAddress.phone}
          </p>

          <p className="label-secondary">
            {savedAddress.house}, {savedAddress.area}
          </p>

          <p className="label-secondary">
            {savedAddress.city}, {savedAddress.state} — {savedAddress.pincode}
          </p>

          {savedAddress.landmark && (
            <p className="label-secondary">
              Landmark: {savedAddress.landmark}
            </p>
          )}

          <div className="saved-actions">
            <button
              className="edit-btn"
              onClick={() => {
                setForm(savedAddress);
                setEditing(true);
              }}
            >
              Edit Address
            </button>

            <button
              className="continue-btn"
              onClick={continueHandler}
            >
              Continue to Checkout
            </button>
          </div>
        </div>
      )}

      {/* ✅ ADDRESS FORM */}
      {(!savedAddress || editing) && (
        <form className="address-form" onSubmit={saveAddress}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Mobile Number</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group-inline">
            <div className="form-half">
              <label>Pincode</label>
              <input
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-half">
              <label>City</label>
              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>State</label>
            <input
              name="state"
              value={form.state}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>House / Building</label>
            <input
              name="house"
              value={form.house}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Area / Street</label>
            <input
              name="area"
              value={form.area}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Landmark (optional)</label>
            <input
              name="landmark"
              value={form.landmark}
              onChange={handleChange}
            />
          </div>

          <button className="save-address-btn" type="submit">
            Save & Continue
          </button>
        </form>
      )}
    </div>
  );
}
