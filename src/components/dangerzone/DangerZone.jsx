function DangerZone() {
  return (
    <div className="mt-5 bg-white p-3 rounded">
      <h3 className="text-danger">Danger Zone</h3>
      <p className="text-muted">
        Delete your profile, along with your authentication associations.
      </p>
      <p className="mt-4 text-muted">
        Delete any and all content you have, such as articles, comments, your
        reading list or chat messages. Allow your username to become available
        to anyone.
      </p>
      <button className="btn btn-lg btn-danger my-3 fs-6">
        Delete Account
      </button>
      <br />
      <p className="text-muted">
        Feel free to contact{" "}
        <span className="text-primary">dashprops@example.com</span> with any
        questions.
      </p>
    </div>
  );
}

export default DangerZone;
