
export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "40px"
      }}
    >
      <div>
        <h1 style={{ fontSize: "72px", marginBottom: "20px" }}>
          AHC INTERIOR
        </h1>

        <p style={{ fontSize: "24px", maxWidth: "900px", lineHeight: "1.6" }}>
          Structural engineering consultancy for residential, commercial and mixed-use developments across Sydney and New South Wales.
        </p>
      </div>
    </main>
  );
}
