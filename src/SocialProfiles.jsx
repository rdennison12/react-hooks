import SOCIAL_PROFILES from './data/socialProfiles';

const SocialProfile = props => {
    const { link, icon } = props.profile;
    return (
        <a href={link} target="_blank" rel="noopener noreferrer">
            <img src={icon} alt="Social Profile" style={{width: 35, height: 35, margin: 10}}/>
        </a>
    )
}

const SocialProfiles = () => {
    return (
        <div style={{textAlign: 'center'}}>
            {SOCIAL_PROFILES.map(profile => (
                <SocialProfile key={profile.id} profile={profile} />
            ))}
        </div>
    )
}
export default SocialProfiles;