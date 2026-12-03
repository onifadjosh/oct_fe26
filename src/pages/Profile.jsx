import { useParams } from "react-router-dom";

const Profile = () => {
  const { username } = useParams();

  return (
    <div className="shell shell--narrow">
      <div className="panel">
        <div className="panel__body">
          <div className="cell-name">
            <div className="avatar avatar--solid">
              {username?.slice(0, 2).toUpperCase()}
            </div>
            <div className="cell-name__text">
              <span className="eyebrow">Profile</span>
              <div className="cell-name__title cell-name__title--lg">
                {username}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
