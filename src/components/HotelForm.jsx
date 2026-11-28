import { useState } from "react";

const emptyForm = {
  title: "",
  description: "",
  image: "",
  latitude: "",
  longitude: "",
  price: "",
};

function HotelForm({ initialData, onSubmit, buttonText }) {
  const [form, setForm] = useState(initialData || emptyForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const err = {};
    const lat = Number(form.latitude);
    const lng = Number(form.longitude);
    const price = Number(form.price);

    if (!form.image) err.image = "Image is required";
    if (!String(form.title).trim()) err.title = "Title is required";
    if (!String(form.description).trim()) err.description = "Description is required";

    if (form.latitude === "") err.latitude = "Latitude is required";
    else if (lat < -90 || lat > 90) err.latitude = "Latitude must be between -90 and 90";

    if (form.longitude === "") err.longitude = "Longitude is required";
    else if (lng < -180 || lng > 180) err.longitude = "Longitude must be between -180 and 180";

    if (form.price === "") err.price = "Price is required";
    else if (price <= 0) err.price = "Price must be greater than 0";

    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length > 0) return;

    onSubmit({
      ...form,
      title: String(form.title).trim(),
      description: String(form.description).trim(),
      latitude: Number(form.latitude),
      longitude: Number(form.longitude),
      price: Number(form.price),
    });

    if (!initialData) setForm(emptyForm);
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label>Hotel Image</label>
        <input type="file" accept="image/*" onChange={handleImage} />
        {form.image && <img className="preview" src={form.image} alt="Hotel preview" />}
        {errors.image && <p className="error">{errors.image}</p>}
      </div>

      <div className="form-group">
        <label>Title</label>
        <input className="input" name="title" value={form.title} onChange={handleChange} />
        {errors.title && <p className="error">{errors.title}</p>}
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea className="input" name="description" rows="4" value={form.description} onChange={handleChange} />
        {errors.description && <p className="error">{errors.description}</p>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Latitude</label>
          <input className="input" type="number" step="any" name="latitude" value={form.latitude} onChange={handleChange} />
          {errors.latitude && <p className="error">{errors.latitude}</p>}
        </div>
        <div className="form-group">
          <label>Longitude</label>
          <input className="input" type="number" step="any" name="longitude" value={form.longitude} onChange={handleChange} />
          {errors.longitude && <p className="error">{errors.longitude}</p>}
        </div>
      </div>

      <div className="form-group">
        <label>Price (₹)</label>
        <input className="input" type="number" name="price" value={form.price} onChange={handleChange} />
        {errors.price && <p className="error">{errors.price}</p>}
      </div>

      <button type="submit" className="btn btn-primary">{buttonText}</button>
    </form>
  );
}

export default HotelForm;
