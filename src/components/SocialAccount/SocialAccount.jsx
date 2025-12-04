import InputSocial from "../inputSocial/InputSocial";

function SocialAccount() {
  return (
    <div>
      <div className="mt-5 bg-white p-3">
        <h4>Social accounts</h4>
        <span className="text-muted">
          Let everyone know where they can find you.
        </span>
        <div className="mt-3">
          <InputSocial social={"Twitter"} place={"Add Twitter Name"} />
          <InputSocial social={"Facebook"} place={"Add Facebook Name"} />
          <InputSocial social={"Instagram"} place={"Add Instagram Name"} />
          <InputSocial social={"Github"} place={"Githun account"} />
          <InputSocial social={"Youtube"} place={"Youtube"} />
          <InputSocial social={"Dribble"} place={"Dribble"} />
        </div>
        <div dir="rtl">
          <button className="btn btn-primary">Save Social</button>
        </div>
      </div>
    </div>
  );
}

export default SocialAccount;
