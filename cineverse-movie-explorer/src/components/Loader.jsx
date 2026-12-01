export default function Loader({ text = "Loading movies..." }) {
  return (
    <div className="loader" role="status">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  );
}
