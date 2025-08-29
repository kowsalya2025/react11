import './PersonalBio.css';

function PersonalBio({ name, age, bio }) {
  return (

    <div className="bio-card">
      <h1 className="bio-title">{name}</h1>
      <p className="bio-age">Age: {age}</p>
      <p className="bio-text">{bio}</p>
    </div>

  );
}

export default PersonalBio;
