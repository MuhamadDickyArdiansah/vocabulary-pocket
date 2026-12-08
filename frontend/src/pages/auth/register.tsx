import { useState } from "react";
import { useNavigate } from "react-router";
import { userRegister } from "../../lib/api/UserApi";

export default function register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [npwp, setNpwp] = useState("");
  const [address, setAddress] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const response = await userRegister({
      username: username,
      email: email,
      password: password,
      npwp: npwp,
      address: address,
    });

    const responseBody = await response.json();
    console.log(responseBody);
    navigate("/login");
  }

  return (
    <div className="flex flex-col max-w-sm mx-auto justify-center">
      <div className="shadow-md bg-white rounded-2xl mb-3 flex flex-col justify-center p-4">
        <div className="text-center ">
          <h3>Vocadixi</h3>
          <h2 className="font-bold">Craete Your Account</h2>
          <p className="text-md">
            Start building your personal pocket dictionary.
          </p>
        </div>
        <form>
          <div className="flex flex-col mt-4">
            <label htmlFor="username">Username</label>
            <input
              className="border rounded-md px-3 py-2"
              type="username"
              name="username"
              value={username}
              id="username"
              placeholder="john.due"
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="flex flex-col mt-4">
            <label htmlFor="email">Email</label>
            <input
              className="border rounded-md px-3 py-2"
              type="email"
              name="email"
              value={email}
              id="email"
              placeholder="you@gmail.com"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="flex flex-col mt-4">
            <div className="flex justify-between">
              <label htmlFor="password">Password</label>
            </div>
            <input
              className="border rounded-md px-3 py-2"
              type="password"
              name="password"
              value={password}
              id="password"
              placeholder="input your password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex flex-col mt-4">
            <label htmlFor="email">Npwp</label>
            <input
              className="border rounded-md px-3 py-2"
              type="text"
              name="npwp"
              id="npwp"
              value={npwp}
              placeholder="input your npwp"
              onChange={(e) => setNpwp(e.target.value)}
            />
          </div>

          <div className="flex flex-col mt-4">
            <label htmlFor="email">Address</label>
            <input
              className="border rounded-md px-3 py-2"
              type="text"
              name="address"
              value={address}
              id="addresss"
              placeholder="input your address"
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full mt-3 bg-blue-600 text-white px-1 py-2 rounded-2xl "
          >
            Sign In
          </button>

          <div>
            <p>
              Sudah punya akun ?{" "}
              <a href="login" className="font-bold text-blue-400">
                Login
              </a>
            </p>
          </div>
        </form>
      </div>
      <p className="text-center text-sm">
        By continuing, you agree to DixyPocket's{" "}
        <a href="#" className="text-blue-300">
          Terms of Service & Privacy Policy.
        </a>
      </p>
    </div>
  );
}
