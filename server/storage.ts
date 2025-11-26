import type { 
  User, InsertUser, Event, NewsArticle, TournamentResult, GalleryImage 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getEvents(): Promise<Event[]>;
  getEventById(id: string): Promise<Event | undefined>;
  getNews(): Promise<NewsArticle[]>;
  getNewsById(id: string): Promise<NewsArticle | undefined>;
  getResults(): Promise<TournamentResult[]>;
  getResultById(id: string): Promise<TournamentResult | undefined>;
  getGallery(): Promise<GalleryImage[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private events: Map<string, Event>;
  private news: Map<string, NewsArticle>;
  private results: Map<string, TournamentResult>;
  private gallery: Map<string, GalleryImage>;

  constructor() {
    this.users = new Map();
    this.events = new Map();
    this.news = new Map();
    this.results = new Map();
    this.gallery = new Map();
    this.seedData();
  }

  private seedData() {
    const sampleEvents: Event[] = [
      {
        id: "evt-fir-2026",
        title: "FIR Racketlon World Tour 2026",
        date: "2026-02-06",
        location: "Multiple Countries",
        venue: "Around the World",
        description: "The FIR Racketlon World Tour 2026 features tournaments across the globe including New Zealand, Hong Kong, Poland, Switzerland, Denmark, Turkey, Germany, Austria, Czech Republic, and more. Team USA players are invited to compete in these prestigious international events.",
        registrationUrl: "https://www.racketlon.net",
        status: "upcoming",
        imageUrl: "/assets/fir_world_tour_2026.jpeg",
        categories: ["World Tour", "International", "Multiple Events"],
      },
      {
        id: "evt-0",
        title: "NYC Racketlon Tournament",
        date: "2025-12-13",
        location: "New York, NY",
        venue: "400 W 61st, New York, NY 10023",
        description: "Join us for the NYC Racketlon Tournament! Open to all levels. $60 per person entry, with 50% discount for women. Tournament runs from 5:30 PM to 9:30 PM. Experience all four racket sports in one exciting evening!",
        registrationUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdHGshnJg0p3xNHNAEUKNzGiKILuW9vXmgZb35EEI1ZmgNePg/viewform",
        status: "registration_open",
        imageUrl: "/assets/IMG_7455_1764192516302.png",
        categories: ["Open", "All Levels"],
      },
      {
        id: "evt-quebec-2025",
        title: "Quebec Racketlon Tournament",
        date: "2025-09-23",
        endDate: "2025-09-24",
        location: "Quebec City, Canada",
        venue: "Quebec Sports Complex",
        description: "Three team members represented the USA in the Canadian racketlon tournament, the only event that replaces squash with pickleball.\n\nResults:\n✅ Kyler King - Gold in U14 Singles\n✅ Leon King - Gold in Men's Division C Singles\n✅ Kyler King & Leon King - Gold in Men's Division C Doubles\n✅ Andy Stenson - Silver in Mixed Doubles Division B",
        status: "past",
        imageUrl: "/images/tennis_player_action_c128ea0f.jpg",
        categories: ["Open", "Men's Elite", "Women's Elite", "Amateur"],
      },
      {
        id: "evt-1",
        title: "Massachusetts Racket Masters 2025",
        date: "2025-04-12",
        endDate: "2025-04-13",
        location: "Northampton, MA",
        venue: "Smith College Athletic Center",
        description: "Join us for the annual Massachusetts Racket Masters tournament! This World Tour event features players from across the Northeast competing in all skill categories. Registration includes lunch on both days.",
        registrationUrl: "https://fir.tournamentsoftware.com",
        status: "past",
        imageUrl: "/images/table_tennis_player__f4c21479.jpg",
        categories: ["Men's Elite", "Women's Elite", "Men's Amateur", "Women's Amateur", "Mixed Doubles"],
      },
      {
        id: "evt-2",
        title: "NYC Racketlon Fun Day",
        date: "2025-05-10",
        location: "New York, NY",
        venue: "Brooklyn Racquet Club",
        description: "A casual introduction to racketlon for players of all levels. Free entry for women! Perfect for first-timers wanting to experience all four sports in a friendly, low-pressure environment.",
        status: "past",
        imageUrl: "/images/badminton_player_act_fcb19431.jpg",
        categories: ["Open", "Beginners"],
      },
      {
        id: "evt-3",
        title: "Portland Open 2025",
        date: "2025-06-21",
        endDate: "2025-06-22",
        location: "Portland, OR",
        venue: "Multnomah Athletic Club",
        description: "The Pacific Northwest's premier racketlon event returns! Two days of competition with players from across the West Coast.",
        status: "past",
        imageUrl: "/images/squash_player_racket_a2f1fec0.jpg",
        categories: ["Men's Elite", "Women's Open", "Seniors 50+", "Mixed Doubles"],
      },
      {
        id: "evt-4",
        title: "Swarthmore Summer Camp",
        date: "2025-07-14",
        endDate: "2025-07-18",
        location: "Swarthmore, PA",
        venue: "Swarthmore College",
        description: "A week-long racketlon training camp for players looking to improve their skills across all four sports. Expert coaching and match play included.",
        status: "past",
        imageUrl: "/images/table_tennis_player__f4c21479.jpg",
        categories: ["Training Camp"],
      },
      {
        id: "evt-5",
        title: "FIR World Championships 2025",
        date: "2025-07-28",
        endDate: "2025-08-03",
        location: "Rotterdam, Netherlands",
        venue: "Rotterdam Sport Center",
        description: "The pinnacle of racketlon competition. Team USA will compete against the world's best in both individual and team events.",
        registrationUrl: "https://fir.tournamentsoftware.com",
        status: "past",
        imageUrl: "/assets/fir_world_team.jpeg",
        categories: ["World Championships", "Nations Cup"],
      },
      {
        id: "evt-6",
        title: "Smith College World Tour Event 2024",
        date: "2024-10-15",
        endDate: "2024-10-16",
        location: "Northampton, MA",
        venue: "Smith College Athletic Center",
        description: "A successful World Tour event featuring players from across the Americas.",
        status: "past",
        imageUrl: "/images/tennis_player_action_64b0566d.jpg",
        categories: ["Men's Elite", "Women's Elite", "Amateur"],
      },
      {
        id: "evt-7",
        title: "NYC Fall Open 2024",
        date: "2024-09-21",
        location: "New York, NY",
        venue: "Manhattan Racquet Club",
        description: "A great fall tournament with strong local participation.",
        status: "past",
        imageUrl: "/images/badminton_player_act_5c1f9376.jpg",
        categories: ["Open", "Beginners"],
      },
      {
        id: "evt-past-1",
        title: "Women's Singles Tournament",
        date: "2025-01-00",
        location: "New York, NY",
        venue: "NYC Racquet Club",
        description: "Women's singles racketlon competition in New York.",
        status: "past",
        imageUrl: "/images/tennis_player_action_64b0566d.jpg",
        categories: ["Women's Elite"],
      },
      {
        id: "evt-past-2",
        title: "Singles and Doubles Tournament",
        date: "2024-10-15",
        location: "New York, NY",
        venue: "NYC Racquet Club",
        description: "Combined singles and doubles racketlon tournament.",
        status: "past",
        imageUrl: "/images/badminton_player_act_fcb19431.jpg",
        categories: ["Open", "Doubles"],
      },
      {
        id: "evt-past-3",
        title: "Smith College Tournament - World Tour",
        date: "2024-04-15",
        location: "Northampton, MA",
        venue: "Smith College Athletic Center",
        description: "Official FIR World Tour event at Smith College featuring elite competition.",
        status: "past",
        imageUrl: "/images/table_tennis_player__f4c21479.jpg",
        categories: ["World Tour", "Elite"],
      },
      {
        id: "evt-past-4",
        title: "Winter Classic Doubles Tournament",
        date: "2024-03-15",
        location: "New York, NY",
        venue: "NYC Racquet Club",
        description: "Winter doubles tournament in New York.",
        status: "past",
        imageUrl: "/images/squash_player_racket_a2f1fec0.jpg",
        categories: ["Doubles"],
      },
      {
        id: "evt-past-5",
        title: "Winter Classic Singles Tournament",
        date: "2024-01-15",
        location: "New York, NY",
        venue: "NYC Racquet Club",
        description: "Winter singles racketlon tournament.",
        status: "past",
        imageUrl: "/images/badminton_player_act_5c1f9376.jpg",
        categories: ["Singles"],
      },
      {
        id: "evt-past-6",
        title: "Drummondville Racketlon Tournament",
        date: "2023-09-15",
        location: "Drummondville, Quebec",
        venue: "Drummondville Sports Complex",
        description: "Tournament in Quebec, Canada.",
        status: "past",
        imageUrl: "/images/tennis_player_action_c128ea0f.jpg",
        categories: ["Open"],
      },
      {
        id: "evt-past-7",
        title: "Swarthmore Racketlon Camp",
        date: "2023-07-15",
        endDate: "2023-07-18",
        location: "Swarthmore, PA",
        venue: "Swarthmore College",
        description: "Summer racketlon training camp at Swarthmore College.",
        status: "past",
        imageUrl: "/images/table_tennis_player__19c111e9.jpg",
        categories: ["Training Camp", "Youth"],
      },
      {
        id: "evt-past-8",
        title: "Women's Racketlon Night",
        date: "2023-03-15",
        location: "New York, NY",
        venue: "NYC Racquet Club",
        description: "Special women's racketlon event in New York.",
        status: "past",
        imageUrl: "/images/badminton_player_act_fcb19431.jpg",
        categories: ["Women's"],
      },
      {
        id: "evt-past-9",
        title: "Tri Racket Dubs Tourney",
        date: "2022-10-15",
        location: "New York, NY",
        venue: "NYC Racquet Club",
        description: "Doubles tournament in New York.",
        status: "past",
        imageUrl: "/images/squash_player_racket_d0ec15f6.jpg",
        categories: ["Doubles"],
      },
      {
        id: "evt-past-10",
        title: "Summer Battle of the Rackets",
        date: "2022-08-15",
        location: "Syracuse, NY",
        venue: "Elevate Fitness",
        description: "Summer racketlon competition at Elevate Fitness in Syracuse.",
        status: "past",
        imageUrl: "/images/tennis_player_action_64b0566d.jpg",
        categories: ["Open"],
      },
      {
        id: "evt-past-11",
        title: "NYC Outdoor Doubles Battle",
        date: "2022-07-15",
        location: "New York, NY",
        venue: "NYC Outdoor Facilities",
        description: "Outdoor doubles racketlon tournament in New York.",
        status: "past",
        imageUrl: "/images/badminton_player_act_5c1f9376.jpg",
        categories: ["Doubles", "Outdoor"],
      },
      {
        id: "evt-past-12",
        title: "Tri Racket Dubs Tourney",
        date: "2022-05-15",
        location: "New York, NY",
        venue: "NYC Racquet Club",
        description: "Doubles tournament in New York.",
        status: "past",
        imageUrl: "/images/squash_player_racket_a2f1fec0.jpg",
        categories: ["Doubles"],
      },
      {
        id: "evt-past-13",
        title: "Granby Racketlon",
        date: "2022-02-15",
        location: "Montreal, Canada",
        venue: "Granby Racquet Club",
        description: "Racketlon tournament in the Montreal area.",
        status: "past",
        imageUrl: "/images/table_tennis_player__f4c21479.jpg",
        categories: ["Open"],
      },
      {
        id: "evt-past-14",
        title: "Frozen Rackets Tournament",
        date: "2022-01-15",
        location: "Syracuse, NY",
        venue: "Elevate Fitness",
        description: "Winter racketlon tournament at Elevate Fitness.",
        status: "past",
        imageUrl: "/images/badminton_player_act_fcb19431.jpg",
        categories: ["Winter"],
      },
    ];

    const sampleNews: NewsArticle[] = [
      {
        id: "news-1",
        title: "Team USA Makes Historic World Cup Debut in Rotterdam",
        excerpt: "World Championships 2025 - Team USA Debuts in the World Cup! Our largest contingent had a blast in Rotterdam with an incredible victory over Switzerland!",
        content: "World Championships 2025 - Team USA Debuts in the World Cup! We sent our largest contingent to Rotterdam and everyone had a blast! One of our teams pulled off a miraculous win over Switzerland, winning by a single point, 143-142 - every point truly counts! Thanks to the heroics of our youngest player, Kyler! The special moment was captured by his Dad.",
        date: "2025-08-03",
        author: "USA Racketlon",
        imageUrl: "/assets/fir_team_photo.jpeg",
        tags: ["World Cup", "Team USA", "International"],
      },
      {
        id: "news-zain",
        title: "Player Spotlight: Zain",
        excerpt: "Meet one of Team USA's top players! Learn about Zain's journey in racketlon and what makes him a standout competitor.",
        content: "Zain is one of Team USA's brightest stars in racketlon. With dedication to excellence across all four sports - table tennis, badminton, squash, and tennis - Zain has consistently performed at the highest levels of national and international competition. His versatility and competitive spirit exemplify what it takes to succeed in this unique sport. Keep hitting those balls and birdies!",
        date: "2025-11-26",
        author: "USA Racketlon",
        imageUrl: "/assets/zain_badminton.jpeg",
        tags: ["Player Spotlight", "Team USA", "Elite"],
      },
      {
        id: "news-2",
        title: "Joanne and Steph Claim Bronze at Doubles World Championships",
        excerpt: "US #1 and #2 ranked women capture bronze medal in elite doubles competition in London.",
        content: "American players Joanne and Steph delivered an outstanding performance at the Racketlon Doubles World Championships, securing the bronze medal in the Women's Elite category. This marks another significant achievement for USA Racketlon on the international stage and demonstrates the growing competitiveness of American players.",
        date: "2024-11-15",
        author: "USA Racketlon",
        imageUrl: "/images/tennis_player_action_c128ea0f.jpg",
        tags: ["Doubles", "World Championships", "Bronze Medal"],
      },
      {
        id: "news-3",
        title: "Smith College Hosts Successful World Tour Event",
        excerpt: "The Northampton tournament drew players from across the Americas for a weekend of high-level competition.",
        content: "Smith College in Northampton, Massachusetts, played host to a successful World Tour event that attracted players from across the United States, Canada, and beyond. The tournament featured competition in multiple categories and showcased the growing popularity of racketlon in the Northeast.",
        date: "2024-10-17",
        author: "USA Racketlon",
        imageUrl: "/images/table_tennis_player__19c111e9.jpg",
        tags: ["World Tour", "Smith College", "Tournament"],
      },
      {
        id: "news-4",
        title: "Wesleyan University Offers Racketlon for Credit",
        excerpt: "Students can now earn academic credit while learning all four racket sports at Wesleyan University.",
        content: "In a first for American higher education, Wesleyan University now offers racketlon as a for-credit physical education course. Students learn all four sports while competing against classmates in a fun, educational environment. This initiative is part of USA Racketlon's effort to introduce the sport to younger generations.",
        date: "2024-09-05",
        author: "USA Racketlon",
        imageUrl: "/images/squash_player_racket_d0ec15f6.jpg",
        tags: ["Education", "Wesleyan", "Youth Development"],
      },
      {
        id: "news-5",
        title: "2025 Tournament Calendar Announced",
        excerpt: "USA Racketlon releases the schedule for the upcoming season with events across the country.",
        content: "The 2025 tournament calendar is now available! This year features more events than ever, with tournaments in Massachusetts, New York, Pennsylvania, Oregon, and more. Whether you're looking for a local fun day or a World Tour competition, there's something for everyone.",
        date: "2024-12-01",
        author: "USA Racketlon",
        imageUrl: "/images/tennis_player_action_64b0566d.jpg",
        tags: ["Calendar", "Tournaments", "2025 Season"],
      },
      {
        id: "news-quebec",
        title: "Team USA Triumphs at Quebec Racketlon Tournament",
        excerpt: "Three USA players dominated the Canadian racketlon tournament with impressive gold and silver medal performances.",
        content: "Team USA had an outstanding showing at the Quebec Racketlon Tournament! Three team members represented the USA in the unique Canadian format that replaces squash with pickleball. Highlights include Kyler King's gold medal in U14 Singles, Leon King's gold in Men's Division C Singles, Kyler King and Leon King's gold in Men's Division C Doubles, and Andy Stenson's silver medal in Mixed Doubles Division B. This Canadian tournament provides a unique challenge and our players rose to the occasion!",
        date: "2025-09-24",
        author: "USA Racketlon",
        imageUrl: "/images/table_tennis_player__f4c21479.jpg",
        tags: ["Tournament", "Team USA", "Canada"],
      },
      {
        id: "news-swarthmore",
        title: "Successful Racketlon Summer Camp at Swarthmore",
        excerpt: "Week-long training camp at Swarthmore College provides players with expert coaching across all four racket sports.",
        content: "USA Racketlon's summer training camp at Swarthmore College was a great success! Players spent a week developing their skills across table tennis, badminton, squash, and tennis with expert coaching and intense match play. The camp provided valuable experience for both developing and elite players looking to refine their technique.",
        date: "2025-07-18",
        author: "USA Racketlon",
        imageUrl: "/images/badminton_player_act_fcb19431.jpg",
        tags: ["Training", "Summer Camp", "Development"],
      },
      {
        id: "news-portland",
        title: "Pacific Northwest Celebrates with Portland Open 2025",
        excerpt: "Premier West Coast racketlon tournament brings strong competition to Portland, Oregon.",
        content: "The Portland Open 2025 was a tremendous success, bringing together elite players from across the West Coast. The two-day tournament featured exciting competition across multiple categories including Men's Elite, Women's Open, Seniors 50+, and Mixed Doubles. Players showcased the high level of racketlon play in the Pacific Northwest region.",
        date: "2025-06-22",
        author: "USA Racketlon",
        imageUrl: "/images/squash_player_racket_a2f1fec0.jpg",
        tags: ["Tournament", "West Coast", "Elite"],
      },
      {
        id: "news-nycfun",
        title: "NYC Fun Day Introduces Racketlon to Local Community",
        excerpt: "Free entry for women and casual atmosphere draws new players to discover racketlon.",
        content: "The NYC Racketlon Fun Day at Brooklyn Racquet Club was a fantastic introduction to the sport! The casual, friendly environment and free entry for women encouraged many first-timers to experience all four racket sports in one evening. The event demonstrated the growing interest in racketlon throughout the New York area.",
        date: "2025-05-10",
        author: "USA Racketlon",
        imageUrl: "/images/badminton_player_act_fcb19431.jpg",
        tags: ["Community", "Beginners", "NYC"],
      },
      {
        id: "news-nycfall24",
        title: "NYC Fall Open 2024 Wraps Up Year",
        excerpt: "Strong local participation at fall tournament in Manhattan marks successful season.",
        content: "The NYC Fall Open 2024 concluded the season with great local participation at the Manhattan Racquet Club. Players from across the tristate area competed in a welcoming atmosphere that celebrates both competitive and recreational racketlon.",
        date: "2024-09-21",
        author: "USA Racketlon",
        imageUrl: "/images/badminton_player_act_5c1f9376.jpg",
        tags: ["Tournament", "NYC", "Community"],
      },
      {
        id: "news-massachusetts",
        title: "Massachusetts Racket Masters Attracts Elite Players",
        excerpt: "Smith College hosts World Tour event with competitors from across the Northeast and Americas.",
        content: "The Massachusetts Racket Masters at Smith College drew elite players from across the Northeast and beyond. The two-day World Tour event featured multiple skill categories and provided excellent competition for developing and experienced players alike. The tournament showcased the growing strength of racketlon in New England.",
        date: "2025-04-13",
        author: "USA Racketlon",
        imageUrl: "/images/tennis_player_action_64b0566d.jpg",
        tags: ["World Tour", "Massachusetts", "Elite"],
      },
      {
        id: "news-historical-1",
        title: "USA Racketlon Best Ever Finish at World Championships",
        excerpt: "Team USA achieves their best finish ever at the Nations Cup with two national team squads competing in Germany.",
        content: "USA Racketlon is proud to announce our best ever finish at the Nations Cup World Championships in Germany! Two national team squads represented the United States in elite international competition, marking a significant achievement for our growing federation. This success reflects the dedication and skill of our players and coaches across the country.",
        date: "2024-08-10",
        author: "USA Racketlon",
        imageUrl: "/images/table_tennis_player__f4c21479.jpg",
        tags: ["World Championships", "Nations Cup", "International"],
      },
      {
        id: "news-historical-2",
        title: "Team USA Dominates World Tour Circuit in 2024",
        excerpt: "American racketlon players earned medals across Europe and beyond, showcasing growing international competitiveness.",
        content: "2024 has been a banner year for Team USA on the World Tour circuit! Our players have been traveling the globe and bringing home medals from prestigious tournaments across the world. From Switzerland and Denmark to France, Norway, India, and Lanzarote, Team USA has demonstrated exceptional skill and dedication. These international successes show that American racketlon is reaching elite levels of competition worldwide.",
        date: "2024-07-15",
        author: "USA Racketlon",
        imageUrl: "/images/badminton_player_act_fcb19431.jpg",
        tags: ["World Tour", "International", "Team USA"],
      },
      {
        id: "newsletter-aug-2025",
        title: "August 2025 Newsletter - Zain Magdon-Ismail Player Spotlight",
        excerpt: "Hope everyone has been enjoying a lovely summer! Read about our star player Zain's incredible journey through racquet sports.",
        content: "Hope everyone has been enjoying a lovely summer!\n\nNEWS AND UPCOMING EVENTS:\n\nWorld Championships 2025 – Team USA Debuts in the World Cup! Our largest contingent had a blast in Rotterdam with an incredible victory over Switzerland!\n\nUpcoming Events:\n- NYC Racketlon Fun Day - Free entry for women!\n- Tournament in Quebec, Canada (September 23-24th)\n- World Tour events in the Canary Islands, Prague and Mumbai!\n\nPlayer Spotlight – Zain Magdon-Ismail: Zain grew up in Albany, NY, where racquet sports weren't just hobbies—they were a way of life. His dad was a national-level badminton player and near-pro in squash. He started playing tennis at age five, then returned to badminton and squash more seriously in college. Now he plays singles #2 in badminton, continues training in squash, and is an emerging star in Racketlon. Despite excellence across four sports, table tennis remains his Achilles' heel! His goal: the U21 World Junior Championships. Keep hitting those balls and birdies!",
        date: "2025-08-13",
        author: "USA Racketlon",
        imageUrl: "/assets/zain_badminton.jpeg",
        tags: ["Newsletter", "Player Spotlight", "Zain", "World Championships"],
      },
      {
        id: "newsletter-dec-2024",
        title: "December 2024 Newsletter - Happy Holidays!",
        excerpt: "Hope everyone had a lovely year full of racket sports and are enjoying the holiday season!",
        content: "Hello!\n\nHope everyone had a lovely year full of racket sports and are enjoying the holiday season!\n\n1) To find the latest news on the USA Racketlon circuit, check out our Instagram and website\n\n2) If you are keen to attend an international event, they are open to all ages/levels! Let us know if you want to compete for TEAM USA at the World Championships in 2025. We would love to send 3 squads to Rotterdam!\n\nUpcoming Events:\n- NYC Women's Singles Racketlon Tournament on Saturday 1/11/25\n- NYC Junior Racketlon Fun Day in Q1\n- Future Tournaments in Canada, Smith College, Stanford University and The MAC club in Portland, Oregon are in the works!\n\n2024 Highlights:\n- Two National Team Squads at World's and our best ever finish!\n- Frequent NYC events + socials for all levels\n- Smith Success! Tournament back at Smith College\n- Swarthmore College Racketlon Junior Camps\n- World Tour Success - TEAM USA has been traveling the world picking up medals in Switzerland, Denmark, France, Norway, India and Lanzarote!\n\nHappy Holidays!",
        date: "2024-12-23",
        author: "USA Racketlon",
        imageUrl: "/images/badminton_player_act_fcb19431.jpg",
        tags: ["Newsletter", "Holidays", "2024 Highlights"],
      },
      {
        id: "newsletter-july-2024",
        title: "July 2024 Newsletter - Smith College Tournament Success",
        excerpt: "Hope everyone is enjoying summer and squeezing in lots of racket sports!",
        content: "Hello!\n\nHope everyone is enjoying summer and squeezing in lots of racket sports!\n\nRecent Highlights:\n- Smith Success! It was awesome to have a tournament back at Smith College after being away for a few years. There was a large turnout of players from the US and Canada!\n- Swarthmore College Racketlon Junior Camp\n- World Tour Success - TEAM USA has been traveling the world picking up medals in Switzerland, Denmark and France!\n\nUpcoming:\n- TEAM USA is sending two squads to compete in Europe at the end of July!\n- Upcoming NYC Racketlon Events – 8/14 NYC Squash Night @412 Squash Association, Women's Night + Junior Fun Day (Dates TBD)!\n- Canadian Swing – check out upcoming events in Ottawa and Drummondville\n- A Stanford University tournament is in the works!\n\nAs always, stay in touch and let us know about any events in your area!",
        date: "2024-07-20",
        author: "USA Racketlon",
        imageUrl: "/images/table_tennis_player__f4c21479.jpg",
        tags: ["Newsletter", "Smith College", "World Tour"],
      },
      {
        id: "newsletter-april-2024",
        title: "April 2024 Newsletter - Andrew Leung Player Spotlight",
        excerpt: "Hope everyone has been enjoying a great 2024 full of racket sports! Meet Andrew Leung, one of our best talents.",
        content: "Hello,\n\nHope everyone has been enjoying a great 2024 full of racket sports!\n\nPlayer Spotlight – Andrew Leung: Andrew was born and raised in Brooklyn, New York. He fell in love with tennis at a street fair and competed across NYC. At 12, he discovered squash and became hooked by the speed, angles, and tactics. He played on his high school varsity team and later for Amherst College. After meeting Patrick Moran, he was introduced to Racketlon and played his first tournament in 2022 at Smith College. He's been an active TEAM USA member ever since, competing on the European circuit and helping Team USA achieve a 3rd place finish at the World Team Championships!\n\nKey Highlights:\n- World Championships Success in London and Rotterdam! Team USA's best ever finish in the team event!\n- Racketlon Summer Camps at Swarthmore and college credit classes at Wesleyan!\n- NYC community growing with recurring events!\n- Slots available for World Tour event at Smith College!\n\nAs always, stay in touch and let us know about any events in your area!",
        date: "2024-04-01",
        author: "USA Racketlon",
        imageUrl: "/images/squash_player_racket_a2f1fec0.jpg",
        tags: ["Newsletter", "Player Spotlight", "Andrew Leung", "World Championships"],
      },
      {
        id: "newsletter-july-2023",
        title: "July 2023 Newsletter - World Championships Prep",
        excerpt: "Big events are upcoming with doubles world championships in London and singles/team world championships in Rotterdam!",
        content: "Big events are upcoming end of July and Early August with doubles world championships in London and singles/team world championships in Rotterdam! A large contingent of US based players are making the trek.\n\nUS BASED PLAYERS ON THE WORLD TOUR\nUS players have been making quite the splash! Stephanie Chung and Pat Moran earned medals in the Canary Islands and Finland! Mikhail Kazantsev won a medal at the Thailand Open! Katrin Maldre added to her collection at the French Open! Stephanie Chung has been continuing her Euro Tour claiming podium finishes in Denmark, Germany and Switzerland!\n\nWOMEN'S RACKETLON NIGHT\nIn honor of women's month, we hosted a women's only racketlon night at Waterline Square in NYC. 25 talented athletes gave the sport a go! We even added pickleball and spikeball as bonus events!\n\nNYC EVENING BATTLES\nMore new players have emerged through various fun days in the Upper West Side of NYC. This has morphed into competitive round robin evenings. Congrats to recent winners Noel Mathew and Nivrith Sekhar!\n\nPLAYER SPOTLIGHT: ALEX PORUSH\nAlex's journey has been one of discovery and passion. From playing tennis in Virginia to becoming a champion in table tennis, then discovering squash at 25, he joined the US National Racketlon team in 2022 and secured the team's historic gold medal at the world championships in Graz, Austria that summer!",
        date: "2023-07-15",
        author: "USA Racketlon",
        imageUrl: "/images/badminton_player_act_5c1f9376.jpg",
        tags: ["Newsletter", "World Championships", "Player Spotlight", "Alex Porush"],
      },
      {
        id: "news-historical-3",
        title: "NYC Women's Racketlon Tournament Showcases Local Talent",
        excerpt: "Women's singles competition brings together top female players for exciting competition in Manhattan.",
        content: "The NYC Women's Singles Racketlon Tournament continues to be a cornerstone event for female racketlon players in the Northeast. The tournament brings together talented women of all levels to compete across the four racket sports. This event is part of USA Racketlon's commitment to growing women's participation and developing the next generation of female champions.",
        date: "2025-01-11",
        author: "USA Racketlon",
        imageUrl: "/images/tennis_player_action_64b0566d.jpg",
        tags: ["NYC", "Women's", "Tournament"],
      },
      {
        id: "news-historical-4",
        title: "Zain Dominates Club La Santa Open with Multiple Medals",
        excerpt: "Star player Zain Magdon-Ismail wins gold in doubles, silver in U21 singles, and wins mini-event at prestigious tournament.",
        content: "Zain Magdon-Ismail had an outstanding performance at the Club La Santa Open, winning gold in the doubles division with his father as his partner. Zain also captured silver in the U21 singles draw and took home the tournament's Gummy Arm mini-event victory. His versatility and competitive drive continue to impress on the international stage.",
        date: "2024-11-05",
        author: "USA Racketlon",
        imageUrl: "/images/squash_player_racket_a2f1fec0.jpg",
        tags: ["Zain", "International", "Doubles"],
      },
      {
        id: "news-historical-5",
        title: "Zain Earns U21 Medals at World Championships",
        excerpt: "Rising star captures silver in U21 doubles at World Doubles Championships and U21 singles at Swiss Open.",
        content: "Young phenom Zain Magdon-Ismail continues his ascent in international racketlon competition. At the World Doubles Championships, he earned silver in the U21 doubles division, and followed that performance with another silver medal in U21 singles at the prestigious Swiss Open in Zurich. With his sights set on the U21 World Junior Championships, Zain is establishing himself as one of America's brightest prospects in the sport.",
        date: "2024-10-30",
        author: "USA Racketlon",
        imageUrl: "/images/badminton_player_act_fcb19431.jpg",
        tags: ["Zain", "U21", "International"],
      },
      {
        id: "news-historical-6",
        title: "International World Tour Events Open to All Players",
        excerpt: "USA Racketlon encourages players of all ages and levels to compete globally at World Tour tournaments.",
        content: "For players looking to experience racketlon on the international stage, the World Tour events offer incredible opportunities! These tournaments are open to all ages and skill levels, making them accessible to both developing and elite players. Whether you're looking for a holiday destination combined with competitive racketlon or serious international competition, there's something for everyone. From the Canary Islands to Prague, Cape Town to Mumbai, the world of racketlon is waiting!",
        date: "2024-12-23",
        author: "USA Racketlon",
        imageUrl: "/images/tennis_player_action_64b0566d.jpg",
        tags: ["World Tour", "International", "Events"],
      },
      {
        id: "news-historical-7",
        title: "USA Racketlon Expands Community Events in Major Cities",
        excerpt: "Growing presence of casual and competitive events in NYC, Philadelphia, Boston, and beyond.",
        content: "USA Racketlon continues to expand its footprint across major American cities with an array of casual and competitive events. From fun days that introduce newcomers to the sport to tournament events that attract elite competitors, we're building a thriving racketlon community. Recent successes include strong turnouts at Smith College, Swarthmore College junior camps, and frequent NYC socials for all levels. If you'd like to help organize events in your area, let us know!",
        date: "2024-07-01",
        author: "USA Racketlon",
        imageUrl: "/images/squash_player_racket_a2f1fec0.jpg",
        tags: ["Community", "Events", "Youth"],
      },
      {
        id: "news-historical-8",
        title: "Swarthmore College Hosts Youth Racketlon Camps",
        excerpt: "Summer training programs introduce young players to the sport and develop their skills across four racket sports.",
        content: "Swarthmore College has become a hub for youth racketlon development, hosting dedicated junior camps that introduce kids to the sport while providing quality coaching. These camps are part of USA Racketlon's broader mission to grow the sport among younger generations. Participants learn all four sports—table tennis, badminton, squash, and tennis—in an supportive environment that emphasizes fun, skill development, and competitive play.",
        date: "2024-06-15",
        author: "USA Racketlon",
        imageUrl: "/images/badminton_player_act_fcb19431.jpg",
        tags: ["Youth", "Training Camp", "Development"],
      },
    ];

    const sampleResults: TournamentResult[] = [
      {
        id: "res-1",
        eventId: "evt-6",
        eventTitle: "Smith College World Tour Event 2024",
        date: "2024-10-16",
        location: "Northampton, MA",
        category: "Men's Elite",
        matches: [
          {
            player1: "Michael Chen",
            player2: "David Wilson",
            scores: {
              tableTennis: { player1: 21, player2: 15 },
              badminton: { player1: 18, player2: 21 },
              squash: { player1: 21, player2: 17 },
              tennis: { player1: 21, player2: 14 },
            },
            total: { player1: 81, player2: 67 },
            winner: "player1",
          },
          {
            player1: "James Rodriguez",
            player2: "Michael Chen",
            scores: {
              tableTennis: { player1: 19, player2: 21 },
              badminton: { player1: 21, player2: 18 },
              squash: { player1: 17, player2: 21 },
              tennis: { player1: 15, player2: 21 },
            },
            total: { player1: 72, player2: 81 },
            winner: "player2",
          },
        ],
      },
      {
        id: "res-2",
        eventId: "evt-6",
        eventTitle: "Smith College World Tour Event 2024",
        date: "2024-10-16",
        location: "Northampton, MA",
        category: "Women's Elite",
        matches: [
          {
            player1: "Joanne Miller",
            player2: "Steph Williams",
            scores: {
              tableTennis: { player1: 21, player2: 18 },
              badminton: { player1: 19, player2: 21 },
              squash: { player1: 21, player2: 16 },
              tennis: { player1: 18, player2: 21 },
            },
            total: { player1: 79, player2: 76 },
            winner: "player1",
          },
        ],
      },
      {
        id: "res-3",
        eventId: "evt-7",
        eventTitle: "NYC Fall Open 2024",
        date: "2024-09-21",
        location: "New York, NY",
        category: "Open",
        matches: [
          {
            player1: "Robert Taylor",
            player2: "Chris Anderson",
            scores: {
              tableTennis: { player1: 21, player2: 12 },
              badminton: { player1: 21, player2: 19 },
              squash: { player1: 18, player2: 21 },
              tennis: { player1: 21, player2: 17 },
            },
            total: { player1: 81, player2: 69 },
            winner: "player1",
          },
          {
            player1: "Sarah Johnson",
            player2: "Emily Davis",
            scores: {
              tableTennis: { player1: 15, player2: 21 },
              badminton: { player1: 21, player2: 18 },
              squash: { player1: 21, player2: 14 },
              tennis: { player1: 19, player2: 21 },
            },
            total: { player1: 76, player2: 74 },
            winner: "player1",
          },
        ],
      },
    ];

    const sampleGallery: GalleryImage[] = [
      {
        id: "img-1",
        url: "/assets/racketlon_gallery_1.jpeg",
        caption: "Team USA at the FIR World Championships 2025 in Rotterdam",
        eventId: "evt-5",
        eventName: "FIR World Championships 2025",
        date: "2025-08-03",
      },
      {
        id: "img-2",
        url: "/assets/racketlon_gallery_2.jpeg",
        caption: "International match action at the World Championships",
        eventId: "evt-5",
        eventName: "FIR World Championships 2025",
        date: "2025-08-03",
      },
      {
        id: "img-3",
        url: "/assets/racketlon_gallery_3.jpeg",
        caption: "Player focus during championship competition",
        eventId: "evt-5",
        eventName: "FIR World Championships 2025",
        date: "2025-08-03",
      },
      {
        id: "img-4",
        url: "/assets/racketlon_gallery_4.jpeg",
        caption: "Squash court action at the championships",
        eventId: "evt-5",
        eventName: "FIR World Championships 2025",
        date: "2025-08-03",
      },
      {
        id: "img-5",
        url: "/assets/racketlon_gallery_5.jpeg",
        caption: "Tennis match during championship play",
        eventId: "evt-5",
        eventName: "FIR World Championships 2025",
        date: "2025-08-03",
      },
      {
        id: "img-6",
        url: "/assets/racketlon_gallery_6.jpeg",
        caption: "Team members sharing a moment during the competition",
        eventId: "evt-5",
        eventName: "FIR World Championships 2025",
        date: "2025-08-03",
      },
      {
        id: "img-7",
        url: "/assets/racketlon_gallery_7.jpeg",
        caption: "Table tennis match at the World Championships",
        eventId: "evt-5",
        eventName: "FIR World Championships 2025",
        date: "2025-08-03",
      },
    ];

    sampleEvents.forEach(event => this.events.set(event.id, event));
    sampleNews.forEach(article => this.news.set(article.id, article));
    sampleResults.forEach(result => this.results.set(result.id, result));
    sampleGallery.forEach(image => this.gallery.set(image.id, image));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getEvents(): Promise<Event[]> {
    return Array.from(this.events.values()).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async getEventById(id: string): Promise<Event | undefined> {
    return this.events.get(id);
  }

  async getNews(): Promise<NewsArticle[]> {
    return Array.from(this.news.values()).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async getNewsById(id: string): Promise<NewsArticle | undefined> {
    return this.news.get(id);
  }

  async getResults(): Promise<TournamentResult[]> {
    return Array.from(this.results.values()).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async getResultById(id: string): Promise<TournamentResult | undefined> {
    return this.results.get(id);
  }

  async getGallery(): Promise<GalleryImage[]> {
    return Array.from(this.gallery.values()).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }
}

export const storage = new MemStorage();
