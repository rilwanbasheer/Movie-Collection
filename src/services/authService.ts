const DEMO_USERNAME = "admin";
const DEMO_PASSWORD = "movie123";

interface LoginResult {
  success: boolean;
  message: string;
  token?: string;
}

export async function loginUser(
  username: string,
  password: string
): Promise<LoginResult> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (!username.trim() || !password.trim()) {
    return {
      success: false,
      message: "Please enter your username and password.",
    };
  }

  if (username !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
    return {
      success: false,
      message: "Invalid username or password.",
    };
  }

  return {
    success: true,
    message: "Login successful.",
    token: `movie-token-${Date.now()}`,
  };
}
