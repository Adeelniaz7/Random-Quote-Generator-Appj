function GenerateButton({ onClick }) {
    return (
        <div>
            <button onClick={onClick}
                style={{ marginTop: "20px", padding: "10px 20px", fontSize: "18px", cursor: "pointer" }}>
                New Quote

            </button>
        </div>
    )
}
export default GenerateButton;