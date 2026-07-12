"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MapPin, ArrowLeft } from "lucide-react";

export default function ShippingAddressPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");

  useEffect(() => {
    const savedAddress =
      localStorage.getItem("shippingAddress");

    if (savedAddress) {
      const data = JSON.parse(savedAddress);

      setName(data.name || "");
      setPhone(data.phone || "");
      setEmail(data.email || "");
      setAddress(data.address || "");
      setCity(data.city || "");
      setState(data.state || "");
      setPincode(data.pincode || "");
    }
  }, []);

  const saveAddress = () => {
    if (
      !name ||
      !phone ||
      !email ||
      !address ||
      !city ||
      !state ||
      !pincode
    ) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem(
      "shippingAddress",
      JSON.stringify({
        name,
        phone,
        email,
        address,
        city,
        state,
        pincode,
      })
    );

    alert("Address Saved Successfully");

    router.push("/cart");
  };

  return (
    <div className="min-h-screen bg-black px-4 py-10">
      <div className="max-w-3xl mx-auto">

        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-white mb-6"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">

          <div className="flex items-center gap-3 mb-8">
            <MapPin className="text-white" size={28} />

            <h1 className="text-4xl font-bold text-white">
              Shipping Address
            </h1>
          </div>

          <div className="grid gap-4">

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="bg-black border border-zinc-700 rounded-xl p-4 text-white"
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
              className="bg-black border border-zinc-700 rounded-xl p-4 text-white"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="bg-black border border-zinc-700 rounded-xl p-4 text-white"
            />

            <textarea
              placeholder="Street Address"
              value={address}
              onChange={(e) =>
                setAddress(e.target.value)
              }
              className="bg-black border border-zinc-700 rounded-xl p-4 text-white min-h-[120px]"
            />

            <input
              type="text"
              placeholder="City"
              value={city}
              onChange={(e) =>
                setCity(e.target.value)
              }
              className="bg-black border border-zinc-700 rounded-xl p-4 text-white"
            />

            <input
              type="text"
              placeholder="State"
              value={state}
              onChange={(e) =>
                setState(e.target.value)
              }
              className="bg-black border border-zinc-700 rounded-xl p-4 text-white"
            />

            <input
              type="text"
              placeholder="Pincode"
              value={pincode}
              onChange={(e) =>
                setPincode(e.target.value)
              }
              className="bg-black border border-zinc-700 rounded-xl p-4 text-white"
            />

            <button
              onClick={saveAddress}
              className="bg-white text-black font-bold py-4 rounded-xl mt-3"
            >
              Save Address
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}