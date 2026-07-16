import React from 'react'
import { motion } from 'framer-motion'
// import img from '../assets/images/Pro.jpg'
const Profile = () => {
  const user = {
    name: 'Basit Khan',
    email: 'Basit@example.com',
    phone: '+92 300 123 4567',
    country: 'Pakistan',
    street: 'House 22, Street 7',
    apartment: 'Togh Sarai, Hangu',
    city: 'Khyber Pakhtunkhwa',
    state: 'Khyber Pakhtunkhwa',
  }

  return (
    <main className="min-h-screen bg-gradient-to-r from-[#62cff4] via-white to-[#62cff4] text-slate-900 px-4 py-16 sm:px-6 lg:px-8">
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mx-auto max-w-6xl rounded-[2rem] bg-black/50 p-8 shadow-[0_30px_90px_rgba(15,23,42,0.08)]"
      >
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-semibold text-white">Account Settings</h1>
          <p className="mt-3 text-sm leading-6 text-white">
            Update your profile details and shipping address to keep your orders flowing smoothly.
          </p>
        </div>

        <div className="mb-10 rounded-[2rem] border border-black/30 bg-black/40 p-8 shadow-sm">
          <div className="mb-10 flex flex-col items-center justify-center gap-4 text-center">
            <div className="relative">
              <img
                src="https://pngtree.com/free-png-vectors/profile-picture"
                alt="Profile"
                className="mx-auto h-28 w-28 rounded-full object-cover shadow-xl"
              />
              <span className="absolute bottom-0 right-0 inline-flex h-9 w-9 items-center justify-center rounded-full bg-cyan-600 text-white shadow-lg">
                Edit ✎
              </span>
            </div>
            <div>
              <p className="text-xl font-semibold text-white">{user.name}</p>
              <p className="text-sm text-white">Premium customer</p>
            </div>
          </div>

          <div className="space-y-6 rounded-[1.75rem] bg-black/25 p-6 shadow-sm">
            <p className="text-bold uppercase tracking-[0.28em] text-white">Personal info</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-white">
                <span className="font-semibold text-white">First Name</span>
                <input
                  type="text"
                  defaultValue={user.name.split(' ')[0]}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-black outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                  placeholder="Enter first name"
                />
              </label>
              <label className="space-y-2 text-sm text-white">
                <span className="font-semibold">Last Name</span>
                <input
                  type="text"
                  defaultValue={user.name.split(' ')[1] || ''}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-black outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                  placeholder="Enter last name"
                />
              </label>
              <label className="space-y-2 text-sm text-white">
                <span className="font-semibold">Phone number</span>
                <input
                  type="tel"
                  defaultValue={user.phone}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-black outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                  placeholder="Enter phone number"
                />
              </label>
              <label className="space-y-2 text-sm text-white">
                <span className="font-semibold">Email Address</span>
                <input
                  type="email"
                  defaultValue={user.email}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-black outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                  placeholder="Enter Email Address"
                />
              </label>
            </div>
          </div>

          <div className="mt-6 rounded-[1.75rem] bg-black/25 p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.28em] text-white">Address (optional)</p>
            <div className="mt-6 space-y-4 text-sm text-slate-700">
              <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
                <span className="text-lg">🇵🇰</span>
                <p className="text-sm font-semibold text-white">{user.country}</p>
              </div>
              <label className="space-y-2">
                <span className="font-semibold text-white">Street Address</span>
                <input
                  type="text"
                  defaultValue={user.street}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-black outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                  placeholder="Enter street address"
                />
              </label>
              <label className="space-y-2">
                <span className="font-semibold text-white">Apt, Suite, Building, Floor, etc.</span>
                <input
                  type="text"
                  defaultValue={user.apartment}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-black outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                  placeholder="Apt, Suite, Building, Floor, etc."
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="font-semibold text-white">City</span>
                  <input
                    type="text"
                    defaultValue={user.city}
                    className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-black outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                    placeholder="Enter city"
                  />
                </label>
                <label className="space-y-2">
                  <span className="font-semibold">State</span>
                  <select
                    defaultValue={user.state}
                    className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-black outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                  >
                    <option>Enter state</option>
                    <option>Khyber Pakhtunkhwa</option>
                    <option>Punjab</option>
                    <option>Sindh</option>
                    <option>Balochistan</option>
                    <option>Islamabad Capital Territory</option>
                  </select>
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
          <button className="rounded-full bg-slate-900 px-8 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            Save
          </button>
          <button className="rounded-full border border-rose-200 bg-rose-50 px-8 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-100">
            Cancel
          </button>
        </div>
      </motion.section>
    </main>
  )
}

export default Profile

