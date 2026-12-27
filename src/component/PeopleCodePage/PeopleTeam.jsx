import teamPhoto from "../../assets/DSC08824-1.jpg";
import "../../css/People.css";

export default function PeopleTeam() {
  return (
    <section className="people-team" aria-label="Meet our team">
      <img className="people-team__photo" src={teamPhoto} alt="The daren&curtis team together outdoors" />
      <div className="people-team__footer" aria-hidden="true" />

      <svg className="people-team__sticker" viewBox="0 0 240 150" role="img" aria-label="Let’s make you stand out">
        <path d="M17 20 190 5q15-1 18 14l15 72q3 14-11 17l-14 3 19 31-68-31-118 10q-15 1-18-14L2 42Q-1 26 17 20Z" transform="translate(7 7)" fill="#073dff" stroke="#171717" strokeWidth="5" strokeLinejoin="round" />
        <path d="M17 14 190 2q15-1 18 14l15 72q3 14-11 17l-14 3 19 31-68-31-118 10q-15 1-18-14L2 36Q-1 20 17 14Z" fill="#ceff00" stroke="#171717" strokeWidth="5" strokeLinejoin="round" />
        <text x="24" y="59" fill="#073dff" fontFamily="Arial, sans-serif" fontSize="20" fontWeight="700" transform="rotate(-7 24 59)">Let’s make you</text>
        <text x="26" y="83" fill="#073dff" fontFamily="Arial, sans-serif" fontSize="20" fontWeight="700" transform="rotate(-7 26 83)">stand out</text>
        <path d="m27 90 106-13" fill="none" stroke="#073dff" strokeWidth="2" />
        <path d="m213 2 5-12m14 29 12-9m-10 27 15 1" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </svg>

      <div className="people-team__honors" aria-label="W. Honors"><strong>W.</strong><span>Honors</span></div>
    </section>
  );
}
