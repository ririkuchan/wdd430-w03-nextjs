"use client";

export default function DashboardPage() {
  function handleSignOut() {
    // /api/logout にアクセスしてサーバー側ログアウト
    window.location.href = "/api/logout";
  }

  return (
    <main style={{ padding: "2rem", color: "white" }}>
      <h1>Dashboard Page</h1>
      <p>This dashboard is only visible after you sign in.</p>

      <button
        onClick={handleSignOut}
        style={{
          marginTop: "1.5rem",
          padding: "0.5rem 1rem",
          background: "#444",
          borderRadius: "6px",
          border: "1px solid #777",
          color: "white",
          cursor: "pointer",
        }}
      >
        Sign Out
      </button>
    </main>
  );
}
