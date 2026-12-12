import SOCIAL_PROFILES from './data/socialProfiles';

const SocialProfile = props => {
    const {link, icon} = props.socialProfile;
    return (
        <a href={link} target="_blank" rel="noopener noreferrer">
            <img src={icon} alt="Social Profile" style={{width: 35, height: 35, margin: 10}}/>
        </a>
    )
}
/*
When adding a new tag, make sure it's inside the <section> tag, otherwise it will cause the layout to break.
e.g. <div> or <section> tags are the parent tags that can be used to wrap the other tags.
Properly nesting the tags is important for maintaining the layout and styling of the components.
In plain text, you want to have a section tag, and then you add the header tag then a section tag for each new section
to be added. This will ensure that the layout remains consistent and visually appealing.
This is the semantically correct way to structure the HTML and will help with accessibility and SEO as well.
 */
const SocialProfiles = () => {
    return (
        <section>
            <header>
                <h3 >Connect with me!</h3>
            </header>
            <section>
                {SOCIAL_PROFILES.map(socialProfile => (
                    <SocialProfile key={socialProfile.id} socialProfile={socialProfile}/>
                ))}
            </section>
        </section>
    )
}
export default SocialProfiles;