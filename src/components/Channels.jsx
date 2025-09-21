import { FaStore, FaHome } from "react-icons/fa"; 

export default function Channels() {
  return (
    <div className="container d-flex justify-content-center gap-4 flex-wrap">
      <div
        className="card shadow-sm p-3 d-flex align-items-center justify-content-between flex-row"
        style={{ width: "25rem", borderRadius: "5px" }}
      >
        <div className="d-flex align-items-center gap-3">
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "5%",
              padding: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <FaStore size={28} color="black" /> {/* Líneas negras sobre fondo blanco */}
          </div>
          <div>
            <h5 className="mb-1">Canal industria</h5>
            <p className="text-muted mb-0 small">Lorem ipsum dolor sit amet</p>
          </div>
        </div>
        <button className="btn btn-warning">Call to action</button>
      </div>

      <div
        className="card shadow-sm p-3 d-flex align-items-center justify-content-between flex-row"
        style={{ width: "25rem", borderRadius: "15px" }}
      >
        <div className="d-flex align-items-center gap-3">
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "50%",
              padding: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <FaHome size={28} color="black" />
          </div>
          <div>
            <h5 className="mb-1">Canal hogar</h5>
            <p className="text-muted mb-0 small">Lorem ipsum dolor sit amet</p>
          </div>
        </div>
        <button className="btn btn-warning">Call to action</button>
      </div>
    </div>
  );
}
