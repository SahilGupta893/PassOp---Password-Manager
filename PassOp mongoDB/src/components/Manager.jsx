import React from "react";
import { useRef, useState, useEffect } from "react";
import { ToastContainer, toast, Bounce } from "react-toastify";
import { v4 as uuidv4 } from "uuid";

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setpasswordArray] = useState([]);

  const getPasswords = async () => {
    try {
      let req = await fetch("http://localhost:3000/");
      if (req.ok) {
        let passwords = await req.json();
        console.log(passwords);
        setpasswordArray(passwords);
      } else {
        console.error("Failed to fetch passwords:", req.status);
        toast.error("Failed to fetch passwords", {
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
    } catch (error) {
      console.error("Error fetching passwords:", error);
      toast.error("Error fetching passwords", {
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
  useEffect(() => {
    getPasswords();
  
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

  const savePassword = async () => {
    console.log(form);
    
    try {
      let method = "POST";
      let body = {...form, id: uuidv4()};
      
      // If form has an id, it means we're editing an existing password
      if (form.id) {
        method = "PUT";
        body = {...form};
      }
      
      const response = await fetch("http://localhost:3000/", {
        method: method, 
        headers: {"Content-Type": "application/json"}, 
        body: JSON.stringify(body)
      });
      
      if (response.ok) {
        // Refresh the password list from the database
        await getPasswords();
        setform({ site: "", username: "", password: "" });
        toast(form.id ? "Password Updated!" : "Password Saved!", {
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
      } else {
        toast.error(form.id ? "Failed to update password" : "Failed to save password", {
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
    } catch (error) {
      console.error("Error saving password:", error);
      toast.error("Error saving password", {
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

  const deletePassword = async (id) => {
    console.log("Deleting Password with id", id);
    let c = confirm("Do you really want to delete this password?");
    if (c) {
      try {
        let res = await fetch("http://localhost:3000/", {
          method: "DELETE", 
          headers: {"Content-Type": "application/json"}, 
          body: JSON.stringify({id})
        });
        
        if (res.ok) {
          // Refresh the password list from the database
          await getPasswords();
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
        } else {
          toast.error("Failed to delete password", {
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
      } catch (error) {
        console.error("Error deleting password:", error);
        toast.error("Error deleting password", {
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
    }
  };

  const editPassword = (id) => {
    console.log("Editing password with id", id);
    const passwordToEdit = passwordArray.find((i) => i.id === id);
    if (passwordToEdit) {
      setform({...passwordToEdit, id: id});
    }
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

      <div className="w-full flex flex-col items-center px-4 py-6 md:py-8 text-slate-100">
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
            <div className="flex gap-4">
              <button
                onClick={savePassword}
                className="flex justify-center items-center gap-2 bg-green-600 hover:bg-green-500 active:bg-green-700 rounded-xl px-6 md:px-8 py-2 md:py-2.5 w-fit border border-green-500/40 font-semibold text-white shadow-lg cursor-pointer"
              >
                <lord-icon
                  src="https://cdn.lordicon.com/efxgwrkc.json"
                  trigger="hover"
                ></lord-icon>
                {form.id ? "Update Password" : "Save Password"}
              </button>
              {form.id && (
                <button
                  onClick={() => setform({ site: "", username: "", password: "" })}
                  className="flex justify-center items-center gap-2 bg-red-600 hover:bg-red-500 active:bg-red-700 rounded-xl px-6 md:px-8 py-2 md:py-2.5 w-fit border border-red-500/40 font-semibold text-white shadow-lg cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="passwords w-full max-w-5xl mt-6 md:mt-8 mb-16">
          <h2 className="justify-center items-center flex font-bold text-xl py-4">
            Your Passwords
          </h2>
          {passwordArray.length === 0 && (
            <div className="text-slate-400">No passwords to show</div>
          )}
          <div className="rounded-2xl overflow-hidden bg-white/5 backdrop-blur ring-1 ring-white/10">
            {passwordArray.length != 0 && (
              <div className="overflow-x-auto custom-scrollbar border border-white/10">
                <table className="table-auto w-full">
                  <thead className="bg-slate-800 text-slate-200">
                    <tr>
                      <th className="py-2 px-2 w-12 md:w-16 text-xs md:text-sm">S.No</th>
                      <th className="py-2 px-2 text-xs md:text-sm">Site</th>
                      <th className="py-2 px-2 text-xs md:text-sm">Username</th>
                      <th className="py-2 px-2 text-xs md:text-sm">Password</th>
                      <th className="py-2 px-2 text-xs md:text-sm">Actions</th>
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
                          className="hover:bg-slate-800/50 bg-slate-900/30"
                        >
                          <td className="py-2 px-2 text-center text-xs md:text-sm">{index + 1}</td>
                          <td className="py-2 px-2 text-center">
                            <div className="flex items-center justify-center gap-1 md:gap-2">
                              <a
                                className="text-green-400 hover:underline text-xs md:text-sm truncate max-w-[120px] md:max-w-none"
                                href={item.site}
                                target="_blank"
                                title={item.site}
                              >
                                {item.site}
                              </a>
                              <div
                                className="lordiconcopy size-5 md:size-7 cursor-pointer"
                                onClick={() => {
                                  copyText(item.site);
                                }}
                              >
                                <lord-icon
                                  style={{ width: "20px", height: "20px" }}
                                  src="https://cdn.lordicon.com/iykgtsbt.json"
                                  trigger="hover"
                                ></lord-icon>
                              </div>
                            </div>
                          </td>
                          <td className="py-2 px-2 text-center">
                            <div className="flex items-center justify-center gap-1 md:gap-2">
                              <span className="text-xs md:text-sm truncate max-w-[100px] md:max-w-none" title={item.username}>{item.username}</span>
                              <div
                                className="lordiconcopy size-5 md:size-7 cursor-pointer"
                                onClick={() => {
                                  copyText(item.username);
                                }}
                              >
                                <lord-icon
                                  style={{ width: "20px", height: "20px" }}
                                  src="https://cdn.lordicon.com/iykgtsbt.json"
                                  trigger="hover"
                                ></lord-icon>
                              </div>
                            </div>
                          </td>
                          <td className="py-2 px-2 text-center">
                            <div className="flex items-center justify-center gap-1 md:gap-2">
                              <span className="text-xs md:text-sm truncate max-w-[100px] md:max-w-none" title={item.password}>{item.password}</span>
                              <div
                                className="lordiconcopy size-5 md:size-7 cursor-pointer"
                                onClick={() => {
                                  copyText(item.password);
                                }}
                              >
                                <lord-icon
                                  style={{ width: "20px", height: "20px" }}
                                  src="https://cdn.lordicon.com/iykgtsbt.json"
                                  trigger="hover"
                                ></lord-icon>
                              </div>
                            </div>
                          </td>
                          <td className="py-2 px-2 text-center">
                            <div className="flex items-center justify-center gap-1 md:gap-2">
                              <span
                                className="cursor-pointer"
                                onClick={() => {
                                  editPassword(item.id);
                                }}
                              >
                                <lord-icon
                                  src="https://cdn.lordicon.com/gwlusjdu.json"
                                  trigger="hover"
                                  style={{ width: "20px", height: "20px" }}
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
                                  style={{ width: "20px", height: "20px" }}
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
