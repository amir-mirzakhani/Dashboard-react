function InputSocial({ social, place }) {
  return (
    <div className="d-flex align-items-center justify-content-between my-3">
      <label htmlFor={social}>{social}</label>
      <input
        type="text"
        id={social}
        placeholder={place}
        className="p-2 w-75 rounded border-1"
      />
    </div>
  );
}
export default InputSocial;
