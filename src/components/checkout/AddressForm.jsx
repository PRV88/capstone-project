import React, { useState } from "react";

export default function AddressForm() {
  const [useSavedAddress, setUseSavedAddress] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    addressLine2: "",
    email: "",
    city: "",
    pin: "",
    phonePrefix: "+91",
    phoneNumber: "",
    state: "",
    country: "India"
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSavedAddressToggle = (e) => {
    setUseSavedAddress(e.target.checked);
    if (e.target.checked) {
      setFormData({
        firstName: "John",
        lastName: "Smith",
        addressLine2: "Apartment 4B, Silicon Heights",
        email: "john.smith@example.com",
        city: "Mumbai",
        pin: "400001",
        phonePrefix: "+91",
        phoneNumber: "9876543210",
        state: "Maharashtra",
        country: "India"
      });
    }
  };

  return (
    <div className="bg-[#262626] border border-[#393939] p-4 sm:p-6 mt-6 font-sans text-xs">
      <h3 className="text-sm font-bold text-white mb-4">Address</h3>

      <div className="mb-4">
        <label className="flex items-center gap-2 text-xs text-[#c6c6c6] cursor-pointer">
          <input
            type="checkbox"
            checked={useSavedAddress}
            onChange={handleSavedAddressToggle}
            className="accent-[#0f62fe] w-4 h-4 bg-[#161616] border border-[#393939]"
          />
          <span>Use Saved Address</span>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        
        <div>
          <label className="block text-[11px] text-[#a8a8a8] mb-1">First Name</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="First Name"
            className="w-full bg-[#161616] border border-[#393939] text-white px-3 py-2 text-xs focus:outline-none focus:border-[#0f62fe]"
          />
        </div>

        <div>
          <label className="block text-[11px] text-[#a8a8a8] mb-1">Last Name</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Last Name"
            className="w-full bg-[#161616] border border-[#393939] text-white px-3 py-2 text-xs focus:outline-none focus:border-[#0f62fe]"
          />
        </div>

        <div>
          <label className="block text-[11px] text-[#a8a8a8] mb-1">Address Line 2</label>
          <input
            type="text"
            name="addressLine2"
            value={formData.addressLine2}
            onChange={handleChange}
            placeholder="Address Line 2"
            className="w-full bg-[#161616] border border-[#393939] text-white px-3 py-2 text-xs focus:outline-none focus:border-[#0f62fe]"
          />
        </div>

        <div>
          <label className="block text-[11px] text-[#a8a8a8] mb-1">e-mail</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e-mail"
            className="w-full bg-[#161616] border border-[#393939] text-white px-3 py-2 text-xs focus:outline-none focus:border-[#0f62fe]"
          />
        </div>

        <div>
          <label className="block text-[11px] text-[#a8a8a8] mb-1">City</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="City"
            className="w-full bg-[#161616] border border-[#393939] text-white px-3 py-2 text-xs focus:outline-none focus:border-[#0f62fe]"
          />
        </div>

        <div>
          <label className="block text-[11px] text-[#a8a8a8] mb-1">Pin</label>
          <input
            type="text"
            name="pin"
            value={formData.pin}
            onChange={handleChange}
            placeholder="000000"
            className="w-full bg-[#161616] border border-[#393939] text-white px-3 py-2 text-xs focus:outline-none focus:border-[#0f62fe]"
          />
        </div>

        <div>
          <label className="block text-[11px] text-[#a8a8a8] mb-1">Phone Number</label>
          <div className="flex gap-1.5">
            <select
              name="phonePrefix"
              value={formData.phonePrefix}
              onChange={handleChange}
              className="bg-[#161616] border border-[#393939] text-white px-2 py-2 text-xs focus:outline-none focus:border-[#0f62fe]"
            >
              <option value="+91">+91</option>
              <option value="+1">+1</option>
            </select>
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="1234567890"
              className="flex-1 bg-[#161616] border border-[#393939] text-white px-3 py-2 text-xs focus:outline-none focus:border-[#0f62fe]"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] text-[#a8a8a8] mb-1">State</label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
            placeholder="State"
            className="w-full bg-[#161616] border border-[#393939] text-white px-3 py-2 text-xs focus:outline-none focus:border-[#0f62fe]"
          />
        </div>

        <div>
          <label className="block text-[11px] text-[#a8a8a8] mb-1">Country</label>
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
            className="w-full bg-[#161616] border border-[#393939] text-white px-3 py-2 text-xs focus:outline-none focus:border-[#0f62fe]"
          >
            <option value="India">India</option>
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
          </select>
        </div>

      </div>
    </div>
  );
}
