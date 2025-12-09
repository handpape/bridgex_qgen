import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { login } from "../services/authService";

export const LoginScreen: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const data = await login({ username, password });
      localStorage.setItem("token", data.token);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message);
      console.error("Login error:", err);
    }
  };

  return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content flex-col lg:flex-row-reverse w-full max-w-5xl justify-around">
        {/* Branding / Text */}
        <div className="text-center lg:text-left mb-8 lg:mb-0">
          <div className="flex justify-center lg:justify-start items-center gap-3 mb-4 text-primary">
            <svg
              fill="none"
              viewBox="0 0 48 48"
              xmlns="http://www.w3.org/2000/svg"
              className="w-16 h-16"
            >
              <path
                d="M42.4 44C42.4 44 36 33.9 41.1 24C46.8 12.9 42.2 4 42.2 4L7 4C7 4 11.6 12.9 5.9 23.9C0.8 33.9 7.2 44 7.2 44L42.4 44Z"
                fill="currentColor"
              ></path>
            </svg>
            <h1 className="text-5xl font-bold">Tools</h1>
          </div>
          <p className="py-6 text-xl">
            AI 기반 시험 문제 생성 플랫폼.
            <br />
            지문을 입력하고 클릭 한 번으로 문제를 만들어보세요.
          </p>
        </div>

        {/* Login Card */}
        <div className="card shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
          <form className="card-body" onSubmit={handleLogin}>
            <h2 className="card-title text-2xl font-bold mb-4">로그인</h2>

            <div className="form-control">
              <label className="label">
                <span className="label-text">이메일 또는 아이디</span>
              </label>
              <input
                type="email"
                placeholder="email@example.com"
                className="input input-bordered"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">비밀번호</span>
              </label>
              <input
                type="password"
                placeholder="password"
                className="input input-bordered"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <label className="label">
                <a href="#" className="label-text-alt link link-hover">
                  비밀번호를 잊으셨나요?
                </a>
              </label>
            </div>

            {error && <p className="text-red-500 text-center">{error}</p>}

            <div className="form-control mt-6">
              <Button type="submit" variant="primary">
                로그인
              </Button>
            </div>

            <div className="divider">소셜 로그인</div>

            <div className="grid grid-cols-2 gap-2">
              <button type="button" className="btn btn-outline btn-sm gap-2">
                <img
                  src="https://lh3.googleusercontent.com/COxitq8kLJZMkTeW_nIoqQV24M7k5vqaFY9skrieUd9M_LzQ11fjiIbyHR0f6-u_00d16p3OS2s=s60"
                  alt="G"
                  className="w-4 h-4"
                />
                Google
              </button>
              <button type="button" className="btn btn-outline btn-sm gap-2">
                <span className="text-yellow-600 font-bold">K</span>
                Kakao
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
