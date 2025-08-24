import React from "react";
import { useRef, useState, useEffect } from "react";
import { ToastContainer, toast, Bounce } from "react-toastify";
import { v4 as uuidv4 } from "uuid";

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setpasswordArray] = useState([]);

  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    if (passwords) {
      setpasswordArray(JSON.parse(passwords));
    }
  }, []);

  const copyText = (text) => {
    toast("Copied", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    navigator.clipboard.writeText(text);
  };

  const showPassword = () => {
    if (!passwordRef.current || !ref.current) return;
    const isCurrentlyText = passwordRef.current.type === "text";
    passwordRef.current.type = isCurrentlyText ? "password" : "text";
    ref.current.src = isCurrentlyText ? "icons/eye.png" : "icons/eyecross.png";
  };

  const savePassword = () => {
    console.log(form);
    const newEntry = { ...form, id: uuidv4() };
    const updated = [...passwordArray, newEntry];
    setpasswordArray(updated);
    localStorage.setItem("passwords", JSON.stringify(updated));
    console.log([...passwordArray, form]);
    setform({ site: "", username: "", password: "" });
    toast("Password Saved!", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
  };

  const deletePassword = (id) => {
    console.log("Deleting Password with id", id);
    let c = confirm("Do you really want to delete this password?");
    if (c) {
      setpasswordArray(passwordArray.filter((item) => item.id !== id));
      localStorage.setItem(
        "passwords",
        JSON.stringify(passwordArray.filter((item) => item.id !== id))
      );
      toast("Password Deleted", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
    }
  };

  const editPassword = (id) => {
    console.log("Editing password with id", id);
    setform(passwordArray.filter((i) => i.id === id)[0]);
    setpasswordArray(passwordArray.filter((item) => item.id !== id));
  };

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      {/** ensure stable ordering for render */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
      <div className="absolute inset-0 z-[-2] bg-[radial-gradient(65%_65%_at_50%_0%,rgba(16,185,129,0.15)_0,rgba(15,23,42,1)_60%)]"></div>

      <div className="h-full flex flex-col items-center justify-center px-4 py-6 md:py-8 text-slate-100">
        <h1 className="text-3xl md:text-4xl font-extrabold text-center">
          <span className="text-green-400">&lt;</span>

          <span>Pass</span>
          <span className="text-green-400">OP/&gt;</span>
        </h1>
        <p className="text-slate-400 text-base md:text-lg text-center">
          Your own Password Manager
        </p>
        <div className="w-full max-w-5xl mt-6 md:mt-8 bg-white/5 backdrop-blur rounded-2xl ring-1 ring-white/10 shadow-xl p-4 md:p-6">
          <div className="flex flex-col gap-4 md:gap-6">
            <input
              value={form.site}
              onChange={handleChange}
              placeholder="Enter Website URL"
              className="rounded-xl border border-white/15 bg-slate-900 text-slate-100 placeholder-slate-400 w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500/40"
              type="text"
              name="site"
              id="site"
            />
            <div className="flex flex-col md:flex-row w-full justify-between gap-4 md:gap-6">
              <input
                value={form.username}
                onChange={handleChange}
                placeholder="Enter Username"
                className="rounded-xl border border-white/15 bg-slate-900 text-slate-100 placeholder-slate-400 w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500/40"
                type="text"
                name="username"
                id="username"
              />
              <div className="relative">
                <input
                  ref={passwordRef}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter Password"
                  className="rounded-xl border border-white/15 bg-slate-900 text-slate-100 placeholder-slate-400 w-full px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-green-500/40"
                  type="password"
                  name="password"
                  id="password"
                />
                <span
                  className="absolute right-1 top-1 cursor-pointer"
                  onClick={showPassword}
                >
                  <img
                    ref={ref}
                    className="p-1 opacity-80 hover:opacity-100"
                    width={28}
                    src="icons/eye.png"
                    alt=""
                  />
                </span>
              </div>
            </div>
            <button
              onClick={savePassword}
              className="flex justify-center items-center gap-2 bg-green-600 hover:bg-green-500 active:bg-green-700 rounded-xl px-6 md:px-8 py-2 md:py-2.5 w-fit border border-green-500/40 font-semibold text-white shadow-lg cursor-pointer"
            >
              <lord-icon
                src="https://cdn.lordicon.com/efxgwrkc.json"
                trigger="hover"
              ></lord-icon>
              Save Password
            </button>
          </div>
        </div>
        <div className="passwords w-full max-w-5xl mt-6 md:mt-8">
          <h2 className="justify-center items-center flex font-bold text-xl py-4">
            Your Passwords
          </h2>
          {passwordArray.length === 0 && (
            <div className="text-slate-400">No passwords to show</div>
          )}
          <div className="rounded-2xl overflow-hidden bg-white/5 backdrop-blur ring-1 ring-white/10">
            {passwordArray.length != 0 && (
              <div className="max-h-[32vh] md:max-h-[36vh] overflow-y-auto no-scrollbar">
                <table className="table-auto w-full">
                  <thead className="bg-slate-800 text-slate-200">
                    <tr>
                      <th className="py-2 w-16">S.No</th>
                      <th className="py-2">Site</th>
                      <th className="py-2">Username</th>
                      <th className="py-2">Password</th>
                      <th className="py-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...passwordArray]
                      .sort((a, b) =>
                        (a.site || "")
                          .toLowerCase()
                          .localeCompare((b.site || "").toLowerCase())
                      )
                      .map((item, index) => (
                        <tr
                          key={item.id ?? index}
                          className="border-t border-white/10 hover:bg-slate-800/50"
                        >
                          <td className="py-2 text-center">{index + 1}</td>
                          <td className="py-2 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <a
                                className="text-green-400 hover:underline"
                                href={item.site}
                                target="_blank"
                              >
                                {item.site}
                              </a>
                              <div
                                className="lordiconcopy size-7 cursor-pointer"
                                onClick={() => {
                                  copyText(item.site);
                                }}
                              >
                                <lord-icon
                                  style={{ width: "24px", height: "24px" }}
                                  src="https://cdn.lordicon.com/iykgtsbt.json"
                                  trigger="hover"
                                ></lord-icon>
                              </div>
                            </div>
                          </td>
                          <td className="py-2 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <span>{item.username}</span>
                              <div
                                className="lordiconcopy size-7 cursor-pointer"
                                onClick={() => {
                                  copyText(item.username);
                                }}
                              >
                                <lord-icon
                                  style={{ width: "24px", height: "24px" }}
                                  src="https://cdn.lordicon.com/iykgtsbt.json"
                                  trigger="hover"
                                ></lord-icon>
                              </div>
                            </div>
                          </td>
                          <td className="py-2 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <span>{item.password}</span>
                              <div
                                className="lordiconcopy size-7 cursor-pointer"
                                onClick={() => {
                                  copyText(item.password);
                                }}
                              >
                                <lord-icon
                                  style={{ width: "24px", height: "24px" }}
                                  src="https://cdn.lordicon.com/iykgtsbt.json"
                                  trigger="hover"
                                ></lord-icon>
                              </div>
                            </div>
                          </td>
                          <td className="py-2 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <span
                                className="cursor-pointer"
                                onClick={() => {
                                  editPassword(item.id);
                                }}
                              >
                                <lord-icon
                                  src="https://cdn.lordicon.com/gwlusjdu.json"
                                  trigger="hover"
                                  style={{ width: "24px", height: "24px" }}
                                ></lord-icon>
                              </span>
                              <span
                                className="cursor-pointer"
                                onClick={() => {
                                  deletePassword(item.id);
                                }}
                              >
                                <lord-icon
                                  src="https://cdn.lordicon.com/skkahier.json"
                                  trigger="hover"
                                  style={{ width: "24px", height: "24px" }}
                                ></lord-icon>
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Manager;
