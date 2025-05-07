import Link from "next/link";
import React from "react";

const Services: React.FC = () => {
  return (
    <div>
      <h1>Our Services</h1>
      <ul>
        <li>
          <Link href="/website-erstellen-lassen-wien/">
            Website Creation in Vienna
          </Link>
        </li>
        <li>
          <Link href="/app-entwicklung-wien/">App Development in Vienna</Link>
        </li>
        <li>
          <Link href="/onlineshop-agentur-in-wien/">
            Online Shop Agency in Vienna
          </Link>
        </li>
        <li>
          <Link href="/webdesign-und-entwicklungsdienste/">
            Learn More About Web Design
          </Link>
        </li>
        <li>
          <Link href="/grafik-design/">Graphic Design</Link>
        </li>
        <li>
          <Link href="/ux-agentur-wien/">UX Agency in Vienna</Link>
        </li>
        <li>
          <Link href="/seo-wien/">SEO in Vienna</Link>
        </li>
        {/* Add more services here as needed */}
      </ul>
    </div>
  );
};

export default Services;
