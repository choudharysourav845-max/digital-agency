import { useMemo, useState } from "react";
import { FaArrowRight, FaMicrophone } from "react-icons/fa6";
import s1 from "../../assets/s1.jpg";
import s2 from "../../assets/s2.jpg";
import s3 from "../../assets/s3.jpg";
import s4 from "../../assets/s4.jpg";
import s5 from "../../assets/s5.jpg";
import s6 from "../../assets/s6.jpg";
import s7 from "../../assets/s7.jpg";
import s8 from "../../assets/s8.jpg";
import s9 from "../../assets/s9.jpg";
import s10 from "../../assets/s10.png";
import "../../css/blog.css";

const articles = [
  { image: s1, categories: ["Performance"], title: "ChatGPT Ads Have Arrived in Slovakia. Can They Bring in New Customers?", description: "According to the latest data, 2.7 million Slovaks aged 14–79 actively use AI tools. As many as 83% of AI users turn to them when looking for information. Instead of relying solely on traditional search, people are..." },
  { image: s2, categories: ["Podcast Option"], podcast: true, title: "Jakub Čech x E-shop King, What social-first means and why to use it for your e-shop too", description: "Competing for search engine rankings is becoming increasingly difficult and expensive for e-shops. That is why successful brands are looking for new paths and winning customers where they actually spend the most time..." },
  { image: s3, categories: ["Worklife", "Podcast Option"], podcast: true, title: "OMV’s Instagram: the collaboration with daren&curtis...", description: "The OMV network of petrol stations is moving from the roads into Instagram feeds as well, and truly in a big way. In collaboration with the social-first agency daren&curtis, it is turning..." },
  { image: s4, categories: ["Performance", "Podcast Option"], podcast: true, title: "Cutting your marketing budget? Turn social media from an...", description: "Looking for a place to save in your marketing budget? Social media is often the first item that comes up for the chop. The reason is simple: many companies still do not see a clear..." },
  { image: s5, categories: ["Performance", "Podcast Option"], podcast: true, title: "Stop looking for your target audience. In 2026, the ad has t...", description: "If someone today claims that advertising success on Meta rests on clicking through interests or demographics, they have probably slept through the times. Advertising on social..." },
  { image: s6, categories: ["Performance", "Content", "Social"], title: "Meta Ads 2026: Either you nail the format, or the algorithm hid...", description: "Why does your beautiful graphic in Meta Ads deliver only average results? The truth is that Meta’s algorithm has changed. Today the winner is no longer the one with the best-set..." },
  { image: s7, categories: ["Behind the scenes", "Inspirations"], title: "How was the Cannes Lions, the biggest advertising festival in th...", description: "The week of the best advertising works from all over the world, two days dedicated to a competition Young Lions, inspiring lectures of world-known creators and brands, an..." },
  { image: s8, categories: ["Inspirations"], title: "Dollar Shave Club – Success sharp as a razor blade", description: "The essence of the entire business “Dollar Shave Club” that is actually assigned for every man is basically the sale of shaving equipment. Dollar Shave Club exploited the hole at the..." },
  { image: s9, categories: ["Online world"], title: "Trends in social media for 2017", description: "As 2016 draws to a close, we’re all in high holiday spirits as we count down the last working days. But before all that, here is a summary of what social media in all likelihood..." },
  { image: s10, categories: ["Inspirations"], title: "7 tips for non-designers to achieve more beautiful visual...", description: "You don’t have to be a designer to create more beautiful content on social networks, blogs or your own website. You just have to pay attention to a few rules. You’ll soon transform..." },
];

const categories = ["All", "Portfolio", "Behind the scenes", "Inspirations", "Online world", "Worklife", "Performance", "Content", "Social", "Podcast Option"];

function ArticleCard({ article, featured = false }) {
  return (
    <article className={`blog-card${featured ? " blog-card--featured" : ""}`}>
      <a className="blog-card__image" href="#article" aria-label={`Read: ${article.title}`}>
        <img src={article.image} alt="" loading="lazy" draggable="false" />
        <div className="blog-card__labels">
          {article.categories.map((category) => <span className={category === "Podcast Option" ? "blog-card__podcast" : "blog-card__tag"} key={category}>{category === "Podcast Option" && <FaMicrophone aria-hidden="true" />}{category}</span>)}
        </div>
      </a>
      <div className="blog-card__body">
        <h2><a href="#article">{article.title}</a></h2>
        <p>{article.description}</p>
        {featured && <a className="blog-card__arrow" href="#article" aria-label={`Read: ${article.title}`}><FaArrowRight /></a>}
      </div>
    </article>
  );
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const filteredArticles = useMemo(() => activeCategory === "All" ? articles : articles.filter((article) => article.categories.includes(activeCategory)), [activeCategory]);
  const featured = filteredArticles.slice(0, 2);
  const remaining = filteredArticles.slice(2);
  const visibleArticles = activeCategory === "All" || showAll ? remaining : remaining.slice(0, 4);

  return (
    <main className="blog-page">
      <div className="blog-page__inner container-fluid">
        <nav className="blog-filters" aria-label="Filter articles">
          {categories.map((category) => (
            <button className={activeCategory === category ? "is-active" : ""} type="button" key={category} onClick={() => { setActiveCategory(category); setShowAll(false); }}>
              {category === "Podcast Option" && <FaMicrophone aria-hidden="true" />}{category}
            </button>
          ))}
        </nav>

        <div className="blog-featured">
          {featured.map((article) => <ArticleCard article={article} featured key={article.title} />)}
        </div>

        {remaining.length > 0 && <div className="blog-grid">{visibleArticles.map((article) => <ArticleCard article={article} key={article.title} />)}</div>}

        {remaining.length > 0 && !showAll && (
          <button className="blog-show-more" type="button" onClick={() => setShowAll(true)}>Show More [{activeCategory === "All" ? articles.length : remaining.length}] <span aria-hidden="true">↓</span></button>
        )}
      </div>
    </main>
  );
}
