// App.js (All Pages + Modern Navbar/Footer Combined)
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import img1 from './img1.jpg';
import img2 from './img2.jpg';
import img3 from './img3.jpg';
import img4 from './img4.jpg';
import img5 from './img5.jpg';
import ver from './ver.jpg';
import wir from './wir.gif';
import grd from './grd.jpg';
import ing from './ing.webp';
import {
  Navbar,
  Nav,
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  ListGroup,
  Table,
  ProgressBar,
} from "react-bootstrap";

import saksham_kaloo_ from './Saksham_Kaloo_Resume.pdf';
import dev from './dev.png';
import ps4 from './ps4.avif';

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "about":
        return <About />;
      case "products":
        return <Products />;
      case "game":
        return <GameDetails />;
      case "services":
        return <Services />;
      case "news":
        return <News />;
      case "contact":
        return <Contact />;
      case "me":
        return <Me />;
      default:
        return <Home />;
    }
  };

  return (
    <>
      {/* Modernized Navbar */}
      <Navbar
        expand="lg"
        sticky="top"
        style={{
          background: "linear-gradient(90deg, #0d0d0d, #1a1a40)",
        }}
        className="shadow-sm"
      >
        <Container>
          <Navbar.Brand
            style={{
              cursor: "pointer",
              color: "#00aaff",
              fontWeight: "bold",
              fontSize: "1.5rem",
            }}
            onClick={() => setCurrentPage("home")}
          >
            PlayStation
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="nav" style={{ borderColor: "#00aaff" }} />
          <Navbar.Collapse id="nav">
            <Nav className="ms-auto">
              {["home", "about", "products", "game", "services", "news", "contact","me"].map((page) => (
                <Nav.Link
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  style={{
                    color: "white",
                    fontWeight: "500",
                    margin: "0 8px",
                    transition: "0.3s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "#00aaff")}
                  onMouseLeave={(e) => (e.target.style.color = "white")}
                >
                  {page.charAt(0).toUpperCase() + page.slice(1)}
                </Nav.Link>
              ))}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {renderPage()}

      {/* Modernized Footer */}
      <footer
        style={{ background: "linear-gradient(90deg, #1a1a40, #0d0d0d)", color: "#ccc" }}
        className="pt-5 pb-3 mt-5"
      >
        <Container>
          <Row className="mb-4">
            <Col md={4}>
              <h5 style={{ color: "#00aaff" }}>About PlayStation</h5>
              <p style={{ fontSize: "0.9rem" }}>
                Your gateway to next-gen gaming, exclusive titles, and an amazing gaming community.
              </p>
            </Col>
            <Col md={4}>
              <h5 style={{ color: "#00aaff" }}>Quick Links</h5>
              <ul className="list-unstyled">
                {["Home", "About", "Products", "Contact",'Me'].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      onClick={() => setCurrentPage(link.toLowerCase())}
                      style={{ color: "#ccc", textDecoration: "none" }}
                      onMouseEnter={(e) => (e.target.style.color = "#00aaff")}
                      onMouseLeave={(e) => (e.target.style.color = "#ccc")}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </Col>
            <Col md={4}>
              <h5 style={{ color: "#00aaff" }}>Follow Us</h5>
              <div>
                {["Facebook", "Twitter", "Instagram"].map((social) => (
                  <Button
                    key={social}
                    variant="outline-light"
                    size="sm"
                    className="me-2 mb-2"
                    style={{ borderColor: "#00aaff", color: "#00aaff" }}
                  >
                    {social}
                  </Button>
                ))}
              </div>
            </Col>
          </Row>
          <div className="text-center" style={{ borderTop: "1px solid #333", paddingTop: "10px" }}>
            <small>&copy; {new Date().getFullYear()} PlayStation Project. All rights reserved.</small>
          </div>
        </Container>
      </footer>
    </>
  );
}

/* ===================== Pages ===================== */

// Home Page (Sections 1,2,3,7)
const Home = () => (
  <>
    <section className="py-5" style={{ background: 'linear-gradient(to right, #f0f4f8, #dfe7ec)' }}>
  <Container>
    {/* Section Title */}
    <h2 className="text-center display-5 fw-bold mb-3">Welcome to the World of PlayStation</h2>
    <p className="text-center lead mb-5">
      Unlock the ultimate gaming universe — powerful consoles, legendary titles, and a global community of passionate players.
    </p>

    {/* Hero Image and Intro */}
    <Row className="align-items-center mb-5">
      <Col md={6}>
        <img
          src={img1}
          alt="PlayStation Adventure"
          className="img-fluid rounded shadow-sm"
        />
      </Col>
      <Col md={6}>
        <h4 className="fw-semibold">Your Journey Starts Here</h4>
        <p>
          Whether you're diving into cinematic exclusives, competing in online battles, or exploring indie masterpieces,
          PlayStation offers an immersive experience for every kind of gamer. With PlayStation Plus, that experience becomes legendary.
        </p>
        <ul className="list-unstyled">
          <li> Explore iconic PlayStation exclusives</li>
          <li> Connect with millions in online multiplayer</li>
          <li> Access exclusive member-only perks and sales</li>
        </ul>
      </Col>
    </Row>

    {/* Benefits Cards */}
    <h3 className="text-center fw-bold mb-4">Why Choose PlayStation Plus?</h3>
    <Row className="g-4 mb-5">
      <Col md={3}>
        <div className="card h-100 border-0 shadow-sm text-center hover-card bg-white">
          <div className="card-body">
            <i className="bi bi-globe fs-1 text-primary mb-3"></i>
            <h5 className="card-title">Global Multiplayer</h5>
            <p className="card-text">
              Compete or cooperate with players around the world in thrilling real-time action.
            </p>
          </div>
        </div>
      </Col>
      <Col md={3}>
        <div className="card h-100 border-0 shadow-sm text-center hover-card bg-white">
          <div className="card-body">
            <i className="bi bi-controller fs-1 text-danger mb-3"></i>
            <h5 className="card-title">Free Monthly Games</h5>
            <p className="card-text">
              Enjoy a rotating collection of top-tier games every month, free for all Plus members.
            </p>
          </div>
        </div>
      </Col>
      <Col md={3}>
        <div className="card h-100 border-0 shadow-sm text-center hover-card bg-white">
          <div className="card-body">
            <i className="bi bi-tags fs-1 text-success mb-3"></i>
            <h5 className="card-title">Exclusive Discounts</h5>
            <p className="card-text">
              Access exclusive deals and early-bird offers on top titles, bundles, and DLCs.
            </p>
          </div>
        </div>
      </Col>
      <Col md={3}>
        <div className="card h-100 border-0 shadow-sm text-center hover-card bg-white">
          <div className="card-body">
            <i className="bi bi-cloud-arrow-down fs-1 text-info mb-3"></i>
            <h5 className="card-title">Cloud Saves</h5>
            <p className="card-text">
              Secure your game progress with cloud storage and pick up where you left off—anytime, anywhere.
            </p>
          </div>
        </div>
      </Col>
    </Row>

    {/* Quote + CTA */}
    <Row className="justify-content-center mb-5">
      <Col md={10}>
        <blockquote className="blockquote text-center fst-italic">
          <p className="mb-0">
            "PlayStation isn’t just a console. It’s a universe where imagination becomes reality  and every player becomes a hero."
          </p>
          <footer className="blockquote-footer mt-2">Gaming Magazine, <cite title="Source Title">NextGen Weekly</cite></footer>
        </blockquote>
      </Col>
    </Row>

    {/* Trusted Logos */}
    <div className="text-center">
      <p className="mb-3 fw-semibold">As Featured In</p>
      <div className="d-flex justify-content-center align-items-center flex-wrap gap-4 mb-4">
        <img src={ing}  height="50%" width="50%" alt="IGN"/>
        <img src={grd}  height="50%"  width="50%" alt="GamesRadar"/>
        <img src={ver}  height="50%"  width="50%" alt="The Verge"/>
        <img src={wir}  height="50%"  width="50%" alt="Wired"/>
      </div>
      <Button variant="primary" size="lg" className="px-4">
        Join PlayStation Now
      </Button>
    </div>
  </Container>

  {/* Hover effect styling */}
  <style>
    {`
      .hover-card {
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }
      .hover-card:hover {
        transform: scale(1.05);
        box-shadow: 0 1rem 2rem rgba(0, 0, 0, 0.15);
      }
    `}
  </style>
</section>

{/* WHY CHOOSE PLAYSTATION */}
<section className="py-5" style={{ background: 'linear-gradient(135deg, #ffffff, #f2f6fa)' }}>
  <Container>
    <h2 className="text-center mb-3 display-5 fw-bold text-gradient">Why Choose PlayStation?</h2>
    <p className="text-center lead mb-4">
      Level up with stunning graphics, blazing-fast performance, and the world’s most loved game franchises.
    </p>

    <Row className="text-center mt-5">
      <Col md={4}>
        <i className="bi bi-lightning-charge-fill fs-1 text-primary mb-3"></i>
        <h5 className="fw-semibold">Lightning Fast Performance</h5>
        <p>Next-gen SSD delivers faster load times and seamless gameplay transitions.</p>
      </Col>
      <Col md={4}>
        <i className="bi bi-stars fs-1 text-warning mb-3"></i>
        <h5 className="fw-semibold">Legendary Game Titles</h5>
        <p>Enjoy franchises like GTA, Call of Duty, WWE 2K, God of War & more on one platform.</p>
      </Col>
      <Col md={4}>
        <i className="bi bi-headset-vr fs-1 text-danger mb-3"></i>
        <h5 className="fw-semibold">Immersive Play</h5>
        <p>Step into thrilling VR experiences that make you feel part of the game world.</p>
      </Col>
    </Row>
  </Container>
</section>

{/* EXCLUSIVE TITLES */}
<section className="py-5 bg-light">
  <Container>
    <h2 className="text-center mb-4 display-6 fw-bold">Top PlayStation Hits</h2>
    <p className="text-center text-muted mb-5">
      From street wars to the wrestling ring, discover games that redefine entertainment.
    </p>
    <Row className="g-4">
      {[
        {
          name: "GTA Vice City",
          desc: "Dive into the neon streets of Vice City in this open-world crime classic.",
          img:img2
        },
        {
          name: "Call of Duty: Warzone",
          desc: "Drop into epic, fast-paced combat with realistic graphics and intense missions.",
          img:img4
        },
        {
          name: "WWE 2K24",
          desc: "Experience the action and drama of WWE in the ring with realistic visuals and fluid gameplay.",
          img:img3
  
        }
      ].map((game, index) => (
        <Col md={4} key={index}>
          <Card className="border-0 shadow-sm hover-card rounded-4">
            <Card.Img variant="top" src={game.img} className="rounded-top-4" />
            <Card.Body>
              <Card.Title className="fw-bold">{game.name}</Card.Title>
              <Card.Text className="text-muted">{game.desc}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  </Container>
</section>



{/* Styling */}
<style>
  {`
    .hover-card {
      transition: transform 0.4s ease, box-shadow 0.4s ease;
    }
    .hover-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 1.25rem 2rem rgba(0, 0, 0, 0.15);
    }

    .text-gradient {
      background: linear-gradient(to right, #007bff, #6610f2);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  `}
</style>

  </>
);

// About Page (Sections 1,2,3,5,7)
const About = () => (
  <>
    
   <section className="bg-light text-dark py-5" style={{ background: "linear-gradient(to right, #e0eafc, #cfdef3)" }}>
  <Container>
    <h1 className="display-4 fw-bold text-center mb-4">About PlayStation</h1>
    <p className="lead text-center mb-5">
      From its revolutionary debut in 1994 to becoming a global gaming icon, PlayStation has redefined how the world plays.
    </p>
    
    <Row className="text-start">
      <Col md={6}>
        <h3 className="fw-semibold mb-3">Our Legacy</h3>
        <p>
          PlayStation began as a groundbreaking idea and evolved into a household name, shaping generations of gamers. With each console—PS1, PS2, PS3, PS4, and the current-gen PS5—Sony has pushed the limits of technology, storytelling, and entertainment.
        </p>
        <p>
          The brand has pioneered immersive gameplay, cinematic storytelling, and fan-favorite franchises like *God of War*, *Uncharted*, *The Last of Us*, and more.
        </p>
      </Col>

      <Col md={6}>
        <h3 className="fw-semibold mb-3">Our Mission</h3>
        <p>
          We aim to empower imagination by delivering powerful gaming experiences to players across the globe. PlayStation isn't just about games—it's about building a connected universe of entertainment, creativity, and community.
        </p>
        <ul className="list-unstyled mt-3">
          <li>Innovation-driven hardware and software</li>
          <li> Global community with 100M+ users</li>
          <li> Exclusive titles that define genres</li>
          <li> Support for indie and AAA developers alike</li>
        </ul>
      </Col>
    </Row>

    <div className="mt-5 text-center">
      <h4 className="fw-bold">Join the Journey</h4>
      <p className="mb-0">
        Whether you're a seasoned gamer or just getting started, PlayStation welcomes you to explore, connect, and play without limits.
      </p>
    </div>
  </Container>
</section>

<section className="py-5 bg-white text-dark">
  <Container>
    <h2 className="text-center fw-bold mb-4">Our Story</h2>
    <p className="lead text-justify">
      The story of PlayStation began in 1994, when Sony introduced its first-ever gaming console, marking a bold entry into the gaming world. What started as an experimental project quickly became a global phenomenon, transforming how people played, connected, and experienced entertainment. With the launch of the PlayStation 2 in 2000, Sony redefined gaming once again—offering DVD playback, a vast game library, and becoming the best-selling console of all time. PlayStation 3 took innovation further in 2006, introducing high-definition graphics, Blu-ray technology, and online gameplay via the PlayStation Network.
      <br /><br />
      The 2013 launch of PlayStation 4 focused heavily on community and immersive storytelling, giving rise to iconic exclusive titles and a powerful social gaming ecosystem. Fast forward to 2020, the PlayStation 5 pushed the boundaries of next-gen gaming with lightning-fast SSDs, ray tracing, and a revolutionary DualSense controller. Today, PlayStation stands not just as a console series, but as a thriving digital universe of gamers, developers, creators, and dreamers. From home entertainment to eSports and virtual reality, PlayStation continues to lead the industry, driven by innovation, creativity, and an enduring passion for play.
    </p>
  </Container>
</section>

 <section className="py-5 bg-light text-dark">
  <Container>
    <h2 className="text-center fw-bold mb-4">Mission of Gamers Today</h2>
    <p className="lead text-justify">
      In today's rapidly evolving digital age, the mission of gamers goes far beyond entertainment. Gamers are no longer just players—they are creators, storytellers, competitors, community builders, and innovators. Whether they’re exploring vast open worlds, competing in high-stakes esports tournaments, or streaming live to global audiences, modern gamers play a pivotal role in shaping culture and technology. Their mission is to push the boundaries of imagination, challenge the norms, and connect with others across borders through shared experiences.
      <br /><br />
      With the rise of virtual reality, online multiplayer ecosystems, modding communities, and inclusive game development, gamers today are driving change in how we interact with digital content. They promote collaboration, celebrate diversity, and support causes through charity streams, game-based learning, and advocacy for mental wellness. Gaming has become a powerful platform for self-expression, career opportunities, and positive social impact. The mission is clear: to build a world where play fuels progress, where skills meet creativity, and where gaming is a respected, inclusive force for good.
    </p>
  </Container>
</section>


   <section className="py-5 bg-light">
  <Container>
    <h2 className="text-center fw-bold mb-4">PlayStation Milestones</h2>

    {/* Ordered List: Console Release Timeline */}
    <h4 className="fw-semibold">Major Console Releases</h4>
    <ol className="mb-4">
      <li>1994  Launch of the first PlayStation (PS1)</li>
      <li>2000  PlayStation 2 (Most-sold console in history)</li>
      <li>2006  PlayStation 3 (Introduction of Blu-ray and PSN)</li>
      <li>2013  PlayStation 4 (Focus on social and online gaming)</li>
      <li>2020  PlayStation 5 (Next-gen graphics and SSD speed)</li>
    </ol>

    {/* Unordered List: Key Achievements */}
    <h4 className="fw-semibold">Notable Achievements</h4>
    <ul className="mb-4">
      <li>Over 500 million PlayStation units sold globally</li>
      <li>PlayStation Network connects 100M+ users</li>
      <li>Introduction of PS VR and cloud gaming</li>
      <li>Multiple Game of the Year titles across platforms</li>
    </ul>

    {/* Table: Console Overview */}
    <h4 className="fw-semibold">Console Overview</h4>
    <div className="table-responsive">
      <Table striped bordered hover>
        <thead className="table-dark">
          <tr>
            <th>Console</th>
            <th>Release Year</th>
            <th>Key Features</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>PlayStation 1</td>
            <td>1994</td>
            <td>3D graphics, CD-based games</td>
          </tr>
          <tr>
            <td>PlayStation 2</td>
            <td>2000</td>
            <td>DVD support, massive game library</td>
          </tr>
          <tr>
            <td>PlayStation 3</td>
            <td>2006</td>
            <td>Blu-ray, online gaming via PSN</td>
          </tr>
          <tr>
            <td>PlayStation 4</td>
            <td>2013</td>
            <td>Social integration, remote play</td>
          </tr>
          <tr>
            <td>PlayStation 5</td>
            <td>2020</td>
            <td>Ray tracing, SSD loading, haptic feedback</td>
          </tr>
        </tbody>
      </Table>
    </div>
  </Container>
</section>

  </>
);

// Products Page (Sections 1,2,4,5,7)
const Products = () => (
  <>
    <section className="bg-dark text-white text-center py-5">
      <Container>
        <h1 className="display-4 fw-bold">Our Products</h1>
        <p className="lead">Explore PlayStation consoles, games, and accessories.</p>
      </Container>
    </section>
    <section className="py-5">
      <Container>
        <h2 className="text-center mb-4">Consoles</h2>
        <Row>
          {["PS5", "PS4", "Accessories"].map((p, i) => (
            <Col md={4} key={i}>
              <Card className="shadow-sm text-center">
                <Card.Img variant="top" src={ps4} />
                <Card.Body>
                  <Card.Title>{p}</Card.Title>
                  <Button variant="primary">Buy Now</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
    <section className="bg-light py-5">
  <Container>
    <h2 className="text-center fw-bold mb-4">Product Comparison: PlayStation 5 vs PlayStation 4</h2>

    {/* Introduction Paragraph */}
    <p className="lead text-center mb-5">
      Discover how the PlayStation 5 redefines the gaming experience compared to its predecessor, the PlayStation 4. With powerful hardware upgrades, improved visuals, and immersive features, PS5 sets a new standard for console gaming.
    </p>

    {/* Product Comparison Table */}
    <Table striped bordered hover responsive className="mb-5">
      <thead className="table-dark">
        <tr>
          <th>Feature</th>
          <th>PlayStation 5 (PS5)</th>
          <th>PlayStation 4 (PS4)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Resolution</td>
          <td>Up to 8K</td>
          <td>Up to 1080p</td>
        </tr>
        <tr>
          <td>Storage</td>
          <td>825GB SSD</td>
          <td>1TB HDD</td>
        </tr>
        <tr>
          <td>Loading Speed</td>
          <td>Ultra-fast (SSD)</td>
          <td>Slower (HDD)</td>
        </tr>
        <tr>
          <td>Frame Rate</td>
          <td>Up to 120 FPS</td>
          <td>Up to 60 FPS</td>
        </tr>
        <tr>
          <td>Controller</td>
          <td>DualSense (Haptic Feedback, Adaptive Triggers)</td>
          <td>DualShock 4</td>
        </tr>
        <tr>
          <td>Ray Tracing</td>
          <td>Supported</td>
          <td>Not Supported</td>
        </tr>
        <tr>
          <td>Backward Compatibility</td>
          <td>Most PS4 games supported</td>
          <td>Limited to PS3/PS2 via streaming</td>
        </tr>
        <tr>
          <td>VR Support</td>
          <td>PSVR2 Compatible</td>
          <td>PSVR (1st Gen)</td>
        </tr>
      </tbody>
    </Table>

    {/* Ordered List: Top PS5 Advancements */}
    <h4 className="fw-semibold mb-3">Top 5 Advancements of PS5:</h4>
    <ol className="mb-4">
      <li>Lightning-fast SSD reduces load times dramatically</li>
      <li>Ray tracing delivers life-like lighting and reflections</li>
      <li>Haptic feedback and adaptive triggers for deeper immersion</li>
      <li>Enhanced resolution and frame rate for smoother gameplay</li>
      <li>Future-ready architecture with support for 8K gaming</li>
    </ol>

    {/* Unordered List: Shared Features */}
    <h4 className="fw-semibold mb-3">Shared Features of PS4 and PS5:</h4>
    <ul>
      <li>PlayStation Network access</li>
      <li>Support for digital downloads and cloud saves</li>
      <li>Access to PlayStation Plus benefits</li>
      <li>Remote Play capabilities</li>
      <li>Parental control features</li>
    </ul>
  </Container>
</section>

    
  </>
);

// Game Details Page (Sections 1,2,3,7,8)
const GameDetails = () => (
  <>
    <section className="bg-dark text-white py-5">
      <Container>
        <Row className="align-items-center">
          <Col md={4}>
            <img src={img5} alt="Game Cover" className="img-fluid rounded shadow" />
          </Col>
          <Col md={8}>
            <h1 className="fw-bold">Spider-Man: Miles Morales</h1>
            <p className="lead">Release Date: Nov 12, 2020</p>
            <Button variant="primary" size="lg" className="me-3">Buy Now</Button>
            <Button variant="outline-light" size="lg">Add to Wishlist</Button>
          </Col>
        </Row>
      </Container>
    </section>

   <section className="py-5 bg-white text-dark">
  <Container>
    <h2 className="text-center fw-bold mb-4">Game Descriptions</h2>
    <p className="lead text-justify">
      PlayStation games are more than just entertainment they are immersive experiences that blend cinematic storytelling, cutting-edge graphics, and emotionally resonant narratives. Whether stepping into the shoes of a superhero, exploring post-apocalyptic worlds, or racing through futuristic tracks, every PlayStation title is crafted to deliver unforgettable adventures.
      <br /><br />
      Take Marvel’s Spider-Man: Miles Morales, for example  a game that not only showcases next-gen visuals and fluid combat mechanics but also tells the coming-of-age story of a young hero discovering his identity. With stunning cityscapes, dynamic weather systems, and deeply human character arcs, players are drawn into an experience that feels alive and real.
      <br /><br />
      Other titles like God of War: Ragnarok, Horizon Forbidden West, and The Last of Us Part II push the boundaries of game design by merging powerful storytelling with high-stakes action, stealth, survival mechanics, and expansive open-world exploration. These games are celebrated not only for their visuals and sound but also for the emotions they evoke — grief, triumph, love, loss, and hope.
      <br /><br />
      From indie masterpieces like Kena: Bridge of Spirits to blockbuster franchises like Gran Turismo, Uncharted, and Final Fantasy, PlayStation offers a diverse portfolio of games that cater to every type of player. Whether you're seeking heart-pounding action, rich lore, strategic gameplay, or artistic beauty, there's a PlayStation game ready to transport you into a new world.
    </p>
  </Container>
</section>

<section className="bg-light py-5 text-dark">
  <Container>
    <h2 className="text-center fw-bold mb-4">PlayStation 5 Key Features</h2>

    {/* Intro Paragraph */}
    <p className="lead text-justify mb-5">
      The PlayStation 5 isn’t just a console — it’s a revolution in gaming technology. With a powerful custom-built architecture, lightning-fast SSD, and stunning 4K visuals, PS5 delivers immersive experiences like never before. Explore the standout features that make it a next-gen powerhouse.
    </p>

    {/* Ordered List: Major Improvements */}
    <h4 className="fw-semibold mb-3">Top 5 Game-Changing Improvements:</h4>
    <ol className="mb-4">
      <li>Custom 825GB SSD for ultra-fast loading</li>
      <li>Ray tracing for realistic lighting and shadows</li>
      <li>DualSense controller with adaptive triggers and haptic feedback</li>
      <li>Up to 120FPS for ultra-smooth gameplay</li>
      <li>3D AudioTech for spatial sound immersion</li>
    </ol>

    {/* Unordered List: Quick Highlights */}
    <h4 className="fw-semibold mb-3">Quick Feature Highlights:</h4>
    <ul className="mb-4">
      <li> 4K Gaming with HDR Support</li>
      <li> Rapid Game Switching</li>
      <li> Backward Compatibility with Most PS4 Games</li>
      <li> Enhanced PlayStation Network Integration</li>
      <li>Game Capture & Share with One Click</li>
    </ul>

    {/* Technical Feature Table */}
    <h4 className="fw-semibold mb-3">Technical Specifications Comparison</h4>
    <div className="table-responsive mb-5">
      <Table striped bordered hover>
        <thead className="table-dark">
          <tr>
            <th>Feature</th>
            <th>PlayStation 5</th>
            <th>PlayStation 4</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Storage</td>
            <td>825GB SSD</td>
            <td>1TB HDD</td>
          </tr>
          <tr>
            <td>Resolution</td>
            <td>Up to 8K</td>
            <td>1080p</td>
          </tr>
          <tr>
            <td>Frame Rate</td>
            <td>Up to 120FPS</td>
            <td>Up to 60FPS</td>
          </tr>
          <tr>
            <td>Ray Tracing</td>
            <td>Supported</td>
            <td>Not Supported</td>
          </tr>
          <tr>
            <td>Audio</td>
            <td>3D AudioTech</td>
            <td>Stereo</td>
          </tr>
        </tbody>
      </Table>
    </div>

    {/* Original ListGroup preserved at the bottom */}
    <h4 className="fw-semibold mb-3">Feature Snapshot</h4>
    <ListGroup>
      <ListGroup.Item>4K visuals with ray tracing</ListGroup.Item>
      <ListGroup.Item>Fast SSD loading</ListGroup.Item>
      <ListGroup.Item>DualSense haptics and adaptive triggers</ListGroup.Item>
      <ListGroup.Item>Next-gen game titles and backward compatibility</ListGroup.Item>
    </ListGroup>
  </Container>
</section>

    <section className="py-5 bg-light text-dark">
  <Container>
    <h2 className="text-center fw-bold mb-4">What Gamers Are Saying</h2>

    {/* Review Summary Paragraph */}
    <p className="lead text-center mb-5">
      PlayStation games continue to set the benchmark in immersive storytelling, visual excellence, and emotional engagement. Critics and fans alike praise the platform for its unforgettable characters, groundbreaking gameplay, and rich cinematic universes that blur the line between games and art.
    </p>

    {/* Testimonial Cards */}
    <Row className="g-4 mb-5">
      <Col md={4}>
        <div className="card h-100 border-0 shadow-sm hover-shadow" style={{ transition: "transform 0.3s", cursor: "pointer" }}>
          <div className="card-body">
            <h5 className="card-title">"An Emotional Masterpiece"</h5>
            <p className="card-text">"The Last of Us Part II left me speechless — it’s not just a game, it’s an emotional journey."</p>
            <p className="fw-semibold text-muted"> Alex, Game Reviewer</p>
          </div>
        </div>
      </Col>
      <Col md={4}>
        <div className="card h-100 border-0 shadow-sm hover-shadow" style={{ transition: "transform 0.3s", cursor: "pointer" }}>
          <div className="card-body">
            <h5 className="card-title">"Next-Level Gameplay"</h5>
            <p className="card-text">"Spider-Man: Miles Morales shows what next-gen consoles are truly capable of — fluid, fast, and fun."</p>
            <p className="fw-semibold text-muted">Priya, Tech Blogger</p>
          </div>
        </div>
      </Col>
      <Col md={4}>
        <div className="card h-100 border-0 shadow-sm hover-shadow" style={{ transition: "transform 0.3s", cursor: "pointer" }}>
          <div className="card-body">
            <h5 className="card-title">"Visually Stunning"</h5>
            <p className="card-text">"Horizon Forbidden West delivers a world so rich, you’ll want to explore every pixel."</p>
            <p className="fw-semibold text-muted"> Ethan, Streamer</p>
          </div>
        </div>
      </Col>
    </Row>

  </Container>

  {/* Custom CSS for hover effect (add in your CSS or style block) */}
  <style>{`
    .hover-shadow:hover {
      transform: scale(1.05);
      box-shadow: 0 0 25px rgba(0, 0, 0, 0.2);
    }
  `}</style>
</section>

    
  </>
);

// Services Page (Sections 1,2,3,6)
const Services = () => (
  <>
    <section
  className="text-white text-center py-5"
  style={{ background: "linear-gradient(to right, #2c3e50, #4ca1af)" }}>

  <Container>
    <h1 className="display-4 fw-bold">Our Services</h1>
    <p className="lead">
      Unlock next-level experiences with <strong>PlayStation Plus</strong> and <strong>PlayStation Now</strong>. Enjoy cloud gaming, exclusive discounts, and online multiplayer access.
    </p>
  </Container>
</section>

    
<section
  className="py-5 text-white"
  style={{ background: "linear-gradient(to right, #1f1c2c, #928dab)" }}>

  <Container>
    <h2 className="text-center mb-4 display-5 fw-bold">PlayStation Plus</h2>
    <p className="text-center mb-5 fs-5">
      Unlock a world of possibilities with exclusive games, member discounts, cloud saves, and online multiplayer access.
    </p>

    <Row>
      <Col md={4} className="mb-4">
        <div className="card h-100 shadow-lg border-0 hover-shadow" style={{ transition: "transform 0.3s", cursor: "pointer" }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}>
          <div className="card-body">
            <h5 className="card-title fw-bold">Amazing Value</h5>
            <p className="card-text">
              “With PlayStation Plus, I’ve gotten access to top-tier games every month. It’s a no-brainer for any serious gamer.”
            </p>
            <p className="text-muted mb-0">Aryan, Gamer & Streamer</p>
          </div>
        </div>
      </Col>

      <Col md={4} className="mb-4">
        <div className="card h-100 shadow-lg border-0 hover-shadow" style={{ transition: "transform 0.3s", cursor: "pointer" }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}>
          <div className="card-body">
            <h5 className="card-title fw-bold">Seamless Experience</h5>
            <p className="card-text">
              “I can play online with my friends around the world, and the cloud saves mean I never lose my progress.”
            </p>
            <p className="text-muted mb-0">Meera, College Student</p>
          </div>
        </div>
      </Col>

      <Col md={4} className="mb-4">
        <div className="card h-100 shadow-lg border-0 hover-shadow" style={{ transition: "transform 0.3s", cursor: "pointer" }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}>
          <div className="card-body">
            <h5 className="card-title fw-bold">Monthly Freebies</h5>
            <p className="card-text">
              “I look forward to the free games every month. The variety and quality are just fantastic.”
            </p>
            <p className="text-muted mb-0"> Rishi, Tech Blogger</p>
          </div>
        </div>
      </Col>
    </Row>
  </Container>
</section>


  <section className="py-5" style={{ backgroundColor: "#f5f5f5" }}>
  <Container>
    <div
      className="p-4 rounded"
      style={{
        backgroundColor: "#ffffff",
        boxShadow: "0 6px 20px rgba(0, 0, 0, 0.15)",
        transition: "transform 0.3s ease",
      }}
    >
      <h2 className="mb-3 text-center fw-bold" style={{ color: "#1e1e2f" }}>
        PlayStation Now
      </h2>
      <p className="text-center lead" style={{ color: "#444" }}>
        Access an ever-growing library of PlayStation games. <strong>Stream</strong> or <strong>download</strong> hundreds of PS2, PS3, and PS4 games directly to your console or PC. Play instantly without waiting — anytime, anywhere.
      </p>
    </div>
  </Container>
</section>
 
    
  </>
);

// News Page (Sections 1,2,5,6)
const News = () => (
  <>
    
   <section
  className="text-white text-center py-5"
  style={{
    backgroundColor: '#2c3e50', // A clean dark blue-gray tone
  }}
>
  <Container>
    <h1 className="display-4 fw-bold">Latest News</h1>
  </Container>
</section>


<section
  className="py-5"
  style={{ backgroundColor: '#f4f6f8' }} // light gray-blue background
>
  <Container>
    <h2 className="text-center mb-3 fw-bold" style={{ color: '#2c3e50' }}>
      Featured Articles
    </h2>
    <p className="text-center" style={{ fontSize: '1.1rem', color: '#555' }}>
      Stay updated with the latest PlayStation announcements, insights, and behind-the-scenes news.
    </p>
  </Container>
</section>

<section className="bg-light py-5">
  <Container>
    <h2 className="text-center mb-4 fw-bold">Upcoming Events</h2>
    <p className="text-center mb-5">Join us for showcases, tournaments, and gaming expos worldwide.</p>
    <Row className="g-4">
      <Col md={4}>
        <div className="p-4 bg-white rounded shadow-sm h-100">
          <h5 className="fw-bold">PlayStation Showcase 2025</h5>
          <p className="text-muted">September 12, 2025 Online Event</p>
          <p>Unveilings of new titles, console updates, and developer insights.</p>
        </div>
      </Col>
      <Col md={4}>
        <div className="p-4 bg-white rounded shadow-sm h-100">
          <h5 className="fw-bold">GameCon Tokyo</h5>
          <p className="text-muted">October 5, 2025  Tokyo, Japan</p>
          <p>Experience live gameplay demos and interact with developers.</p>
        </div>
      </Col>
      <Col md={4}>
        <div className="p-4 bg-white rounded shadow-sm h-100">
          <h5 className="fw-bold">EuroGamer Expo</h5>
          <p className="text-muted">November 20, 2025  Berlin, Germany</p>
          <p>Join thousands of fans for a weekend of competitive gaming and tech previews.</p>
        </div>
      </Col>
    </Row>
  </Container>
</section>

  </>
);

// Contact Page (Sections 1,2,5,6)
const Contact = () => (
  <>
    <section className="bg-dark text-white text-center py-5">
      <Container>
        <h1 className="display-4 fw-bold">Contact Us</h1>
      </Container>
    </section>
    <section className="py-5">
      <Container>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control type="text" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Message</Form.Label>
            <Form.Control as="textarea" rows={5} />
          </Form.Group>
          <Button variant="primary" type="submit">Send</Button>
        </Form>
      </Container>
    </section>
    <section className="bg-light py-5">
      <Container>
        <h2>Business Hours</h2>
        <ul>
          <li>Mon-Fri: 9 AM - 6 PM</li>
          <li>Sat: 10 AM - 4 PM</li>
          <li>Sun: Closed</li>
        </ul>
      </Container>
    </section>
    <section className="py-5 text-center">
      <Container>
        <h2>Follow Us</h2>
        <Button variant="outline-dark" className="me-2">Facebook</Button>
        <Button variant="outline-dark" className="me-2">Twitter</Button>
        <Button variant="outline-dark">Instagram</Button>
      </Container>
    </section>
  </>
);


const Me = () => {
    return(
      <section className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-4">About the Developer</h2>
        <Row className="align-items-center">
          <Col md={5}>
            <img
              src={dev}
              alt="Developer Portrait"
              className="img-fluid rounded shadow"
            />
          </Col>
          <Col md={7}>
            <h3 className="fw-bold">Saksham Kaloo</h3>
            <p><strong>Title:</strong> MERN Stack Web Developer</p>
            <p><strong>Location:</strong> Jammu, India</p>
            <p>
              Passionate about web development and creating user-friendly web
              applications. With a strong foundation in the MERN stack, I
              specialize in building full-stack projects that are fast,
              responsive, and reliable.
            </p>
            <ListGroup className="mb-3">
              <ListGroup.Item><strong>Email:</strong> sakshamkaloo@gmail.com</ListGroup.Item>
              <ListGroup.Item><strong>Phone:</strong> +91-9596861299</ListGroup.Item>
              <ListGroup.Item><strong>GitHub:</strong> https://github.com/sakshamkaloo</ListGroup.Item>
              <ListGroup.Item><strong>LinkedIn:</strong>https://www.linkedin.com/in/saksham-kaloo-0b8768227/</ListGroup.Item>
            </ListGroup>
              <a href={saksham_kaloo_} download>
            <Button variant="primary">Download Resume</Button>
              </a>
            
          </Col>
        </Row>
        <hr className="my-5" />
        <Row>
          <Col md={6}>
            <h4 className="mb-3">Skills Overview</h4>
            <ul>
              <li>MERN Stack (MongoDB, Express, React, Node.js)</li>
              <li>Frontend: HTML5, CSS3, Bootstrap, Tailwind</li>
              <li>Backend: REST APIs, Express.js</li>
              <li>Database: MongoDB, Mongoose</li>
            </ul>
          </Col>
          <Col md={6}>
            <h4 className="mb-3">Fun Facts</h4>
            <ul>
              <li>Loves gaming and anime</li>
              <li>Coffee enthusiast </li>
              <li>Enjoys solving coding challenges</li>
              <li>Always learning something new</li>
            </ul>
          </Col>
        </Row>
      </Container>
    </section>
    )
  
};

export default App;
