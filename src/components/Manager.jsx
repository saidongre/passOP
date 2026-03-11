import React, { useEffect } from 'react'
import { useRef } from 'react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';



const Manager = () => {
    const ref = useRef();
    const passwordRef = useRef();
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])
    const [saving, setSaving] = useState(false)
    const [editing, setEditing] = useState(null)
    const [editForm, setEditForm] = useState({ site: "", username: "", password: "" })


    useEffect(() => {
        const load = async () => {
            try {
                const res = await fetch("/api/passwords");
                if (!res.ok) throw new Error("Failed to load");
                const items = await res.json();
                setpasswordArray(items);
                localStorage.setItem("passwords", JSON.stringify(items));
            } catch {
                const passwords = localStorage.getItem("passwords");
                if (passwords) setpasswordArray(JSON.parse(passwords));
            }
        };
        load();
    }, [])

    const showpassword = () => {

        passwordRef.current.type = "text";
        console.log(ref.current.src)
        if (ref.current.src.includes("icons/eyecross.png")) {
            ref.current.src = "icons/eye.png";
            passwordRef.current.type = "password";
        }
        else {
            ref.current.src = "icons/eyecross.png";
            passwordRef.current.type = "text";
        }
    }

    const savePassword = async () => {
        if (!form.site || !form.username || !form.password) return;
        setSaving(true)
        try {
            const res = await fetch("/api/passwords", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            if (!res.ok) throw new Error("Failed to save");
            const created = await res.json();
            const next = [created, ...passwordArray];
            setpasswordArray(next);
            localStorage.setItem("passwords", JSON.stringify(next));
            setform({ site: "", username: "", password: "" });
            toast.success('Saved to vault')
        } catch {
            const next = [...passwordArray, form];
            setpasswordArray(next);
            localStorage.setItem("passwords", JSON.stringify(next));
            setform({ site: "", username: "", password: "" });
            toast.success('Saved locally')
        } finally {
            setSaving(false)
        }
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const copyText = async (label, value) => {
        try {
            await navigator.clipboard.writeText(String(value ?? ''))
            toast.success(`${label} copied`)
        } catch {
            toast.error('Copy failed')
        }
    }

    const startEdit = (item) => {
        setEditing(item)
        setEditForm({
            site: item?.site ?? '',
            username: item?.username ?? '',
            password: item?.password ?? '',
        })
    }

    const submitEdit = async () => {
        if (!editing) return
        const id = editing._id
        const payload = { ...editForm }
        try {
            if (id) {
                const res = await fetch(`/api/passwords/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                })
                if (!res.ok) throw new Error('Failed to update')
                const updated = await res.json()
                const next = passwordArray.map((p) => (p._id === id ? updated : p))
                setpasswordArray(next)
                localStorage.setItem("passwords", JSON.stringify(next))
                toast.success('Updated')
            } else {
                const next = passwordArray.map((p) =>
                    p === editing ? { ...p, ...payload } : p
                )
                setpasswordArray(next)
                localStorage.setItem("passwords", JSON.stringify(next))
                toast.success('Updated locally')
            }
            setEditing(null)
        } catch {
            toast.error('Update failed')
        }
    }

    const deleteItem = async (item) => {
        const id = item?._id
        try {
            if (id) {
                const res = await fetch(`/api/passwords/${id}`, { method: 'DELETE' })
                if (!res.ok && res.status !== 204) throw new Error('Failed to delete')
                const next = passwordArray.filter((p) => p._id !== id)
                setpasswordArray(next)
                localStorage.setItem("passwords", JSON.stringify(next))
                toast.success('Deleted')
            } else {
                const next = passwordArray.filter((p) => p !== item)
                setpasswordArray(next)
                localStorage.setItem("passwords", JSON.stringify(next))
                toast.success('Deleted locally')
            }
        } catch {
            toast.error('Delete failed')
        }
    }
    return (
        <>
            <div className="mycontainer">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto max-w-5xl"
                >
                    <div className="text-center">
                        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/15">
                            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.7)]" />
                            <span className="text-sm text-white/80">Securely store and retrieve credentials</span>
                        </div>
                        <h1 className="mt-6 text-4xl md:text-6xl font-black tracking-tight">
                            Your <span className="text-yellow-300">Password Vault</span>
                        </h1>
                        <p className="mt-3 text-white/70">
                            Fast, clean, and synced with MongoDB. Built with React + Tailwind.
                        </p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="mt-10 rounded-3xl bg-white/10 backdrop-blur-xl ring-1 ring-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
                    >
                        <div className="p-6 md:p-8">
                            <div className="flex flex-col md:flex-row gap-4">
                                <div className="flex-1">
                                    <label className="text-xs font-semibold text-white/60">Website</label>
                                    <input
                                        value={form.site}
                                        onChange={handleChange}
                                        className="mt-2 w-full rounded-2xl bg-black/30 px-4 py-3 text-white placeholder:text-white/40 ring-1 ring-white/15 focus:ring-2 focus:ring-yellow-300/60 outline-none"
                                        type="text"
                                        placeholder="https://example.com"
                                        name="site"
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="text-xs font-semibold text-white/60">Username</label>
                                    <input
                                        value={form.username}
                                        onChange={handleChange}
                                        className="mt-2 w-full rounded-2xl bg-black/30 px-4 py-3 text-white placeholder:text-white/40 ring-1 ring-white/15 focus:ring-2 focus:ring-yellow-300/60 outline-none"
                                        type="text"
                                        placeholder="name@domain.com"
                                        name="username"
                                    />
                                </div>
                            </div>

                            <div className="mt-4">
                                <label className="text-xs font-semibold text-white/60">Password</label>
                                <div className="relative mt-2">
                                    <input
                                        ref={passwordRef}
                                        value={form.password}
                                        onChange={handleChange}
                                        className="w-full rounded-2xl bg-black/30 pl-4 pr-12 py-3 text-white placeholder:text-white/40 ring-1 ring-white/15 focus:ring-2 focus:ring-yellow-300/60 outline-none"
                                        type="password"
                                        placeholder="••••••••••"
                                        name="password"
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl bg-white/10 px-3 py-2 ring-1 ring-white/15 hover:bg-white/15 transition"
                                        onClick={showpassword}
                                        aria-label="Toggle password visibility"
                                    >
                                        <img ref={ref} className="opacity-90" width={18} src="icons/eye.png" alt="eye" />
                                    </button>
                                </div>
                            </div>

                            <div className="mt-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                                <div className="text-sm text-white/60">
                                    {passwordArray.length} saved item{passwordArray.length === 1 ? "" : "s"}
                                </div>
                                <motion.button
                                    whileHover={{ y: -1 }}
                                    whileTap={{ scale: 0.98 }}
                                    disabled={saving}
                                    onClick={savePassword}
                                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-yellow-400 px-5 py-3 font-bold text-black shadow-[0_20px_40px_rgba(250,204,21,0.25)] disabled:opacity-60"
                                >
                                    <span>{saving ? "Saving..." : "Add to vault"}</span>
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>

                    <div className="mt-10">
                        <div className="flex items-end justify-between gap-4">
                            <h2 className="text-xl md:text-2xl font-extrabold tracking-tight">Saved passwords</h2>
                            <div className="text-sm text-white/60">Copy, edit, or delete</div>
                        </div>

                        <div className="mt-4 overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/15 backdrop-blur-xl">
                            <div className="grid grid-cols-12 gap-0 border-b border-white/10 px-4 py-3 text-xs font-semibold text-white/60">
                                <div className="col-span-5 md:col-span-5">Site</div>
                                <div className="col-span-4 md:col-span-4">Username</div>
                                <div className="hidden md:block md:col-span-2 text-right">Password</div>
                                <div className="col-span-3 md:col-span-1 text-right">Actions</div>
                            </div>

                            <div className="divide-y divide-white/10">
                                <AnimatePresence initial={false}>
                                    {passwordArray.length === 0 && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="px-4 py-10 text-center text-white/60"
                                        >
                                            No passwords saved yet.
                                        </motion.div>
                                    )}

                                    {passwordArray.map((item, index) => (
                                        <motion.div
                                            key={item._id ?? index}
                                            initial={{ opacity: 0, y: 6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.25 }}
                                            className="grid grid-cols-12 items-center px-4 py-4"
                                        >
                                            <div className="col-span-5 md:col-span-5 truncate">
                                                <a
                                                    className="text-yellow-300 hover:text-yellow-200 font-semibold transition"
                                                    href={item.site}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    {item.site}
                                                </a>
                                            </div>
                                            <div className="col-span-4 md:col-span-4 truncate text-white/80 flex items-center gap-2">
                                                <span className="truncate">{item.username}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => copyText('Username', item.username)}
                                                    className="shrink-0 rounded-lg bg-white/10 px-2 py-1 text-[11px] text-white/80 ring-1 ring-white/15 hover:bg-white/15 transition"
                                                >
                                                    Copy
                                                </button>
                                            </div>
                                            <div className="hidden md:block md:col-span-2 text-right">
                                                <button
                                                    type="button"
                                                    onClick={() => copyText('Password', item.password)}
                                                    className="inline-flex items-center rounded-xl bg-black/30 px-3 py-1 text-xs text-white/70 ring-1 ring-white/10 hover:ring-white/25 transition"
                                                >
                                                    Copy password
                                                </button>
                                            </div>
                                            <div className="col-span-3 md:col-span-1 flex justify-end gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => startEdit(item)}
                                                    className="rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold ring-1 ring-white/15 hover:bg-white/15 transition"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => deleteItem(item)}
                                                    className="rounded-xl bg-rose-500/20 px-3 py-2 text-xs font-semibold text-rose-200 ring-1 ring-rose-400/20 hover:bg-rose-500/25 transition"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            <AnimatePresence>
                {editing && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            className="w-full max-w-lg rounded-3xl bg-slate-950/70 backdrop-blur-xl ring-1 ring-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
                        >
                            <div className="p-6">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <div className="text-lg font-extrabold tracking-tight">Edit entry</div>
                                        <div className="text-sm text-white/60">Update site, username and password</div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setEditing(null)}
                                        className="rounded-xl bg-white/10 px-3 py-2 text-sm ring-1 ring-white/15 hover:bg-white/15 transition"
                                    >
                                        Close
                                    </button>
                                </div>

                                <div className="mt-5 space-y-3">
                                    <input
                                        value={editForm.site}
                                        onChange={(e) => setEditForm({ ...editForm, site: e.target.value })}
                                        className="w-full rounded-2xl bg-black/30 px-4 py-3 text-white placeholder:text-white/40 ring-1 ring-white/15 focus:ring-2 focus:ring-yellow-300/60 outline-none"
                                        placeholder="https://example.com"
                                    />
                                    <input
                                        value={editForm.username}
                                        onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                                        className="w-full rounded-2xl bg-black/30 px-4 py-3 text-white placeholder:text-white/40 ring-1 ring-white/15 focus:ring-2 focus:ring-yellow-300/60 outline-none"
                                        placeholder="name@domain.com"
                                    />
                                    <input
                                        value={editForm.password}
                                        onChange={(e) => setEditForm({ ...editForm, password: e.target.value })}
                                        className="w-full rounded-2xl bg-black/30 px-4 py-3 text-white placeholder:text-white/40 ring-1 ring-white/15 focus:ring-2 focus:ring-yellow-300/60 outline-none"
                                        placeholder="••••••••••"
                                    />
                                </div>

                                <div className="mt-6 flex justify-end gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setEditing(null)}
                                        className="rounded-2xl bg-white/10 px-5 py-3 font-semibold ring-1 ring-white/15 hover:bg-white/15 transition"
                                    >
                                        Cancel
                                    </button>
                                    <motion.button
                                        whileHover={{ y: -1 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="button"
                                        onClick={submitEdit}
                                        className="rounded-2xl bg-yellow-400 px-5 py-3 font-bold text-black shadow-[0_20px_40px_rgba(250,204,21,0.25)]"
                                    >
                                        Save changes
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
export default Manager

