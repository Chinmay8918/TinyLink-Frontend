"use client";
import React from "react";

const Portfolio = () => {
  return (
    <div className="max-w-5xl mx-auto p-6 space-y-10">
      {/* HEADER */}
      <header className="text-center">
        <h1 className="text-4xl font-bold">Chinmay Biswas</h1>
        <p className="text-gray-600 text-lg mt-2">
          Full-Stack Developer • Node.js • .NET Core • MongoDB • React • Next.js
          • SQL
        </p>
      </header>

      {/* COVER LETTER */}
      <section className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">Cover Letter</h2>

        <p className="leading-7 text-gray-700">
          My name is <b>Chinmay Biswas</b>, and I am currently working as an
          Assistant System Engineer at Capsitech IT Services. I am serving a
          15-day notice period and actively exploring new opportunities.
        </p>

        <p className="leading-7 text-gray-700 mt-3">
          I am a <b>full-stack software engineer with 1 year of experience</b>,
          specializing in building scalable and secure applications using{" "}
          <b>
            Node.js, C#, .NET Core, MongoDB, SQL, React.js, Next.js, and
            TypeScript
          </b>
          .
        </p>

        <p className="leading-7 text-gray-700 mt-3">
          During my tenure at Capsitech, I contributed to several full-stack
          development projects, focusing on backend architecture, authentication
          systems, REST API development, and database optimization, while also
          creating intuitive, user-friendly UI screens.
        </p>

        <p className="leading-7 text-gray-700 mt-3">
          One project I am particularly proud of is{" "}
          <b>Capsicore – Community + Workspace Collaboration Platform</b>, where
          I designed and implemented critical features such as multi-layer admin
          controls, verification workflows, workspace modules, reporting, and
          optimized MongoDB aggregation pipelines.
        </p>

        <p className="leading-7 text-gray-700 mt-3">
          Thank you for considering my application. I look forward to
          contributing to your organization.
        </p>
      </section>

      {/* PROJECT SECTION */}
      <section className="bg-white p-6 rounded-lg shadow">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">
            Capsicore – Community + Workspace Collaboration Platform
          </h2>

          <a
            href="https://capsicore.com/"
            target="_blank"
            className="text-blue-600 underline font-medium"
          >
            Visit Project →
          </a>
        </div>

        <h3 className="mt-4 text-xl font-semibold">Project Overview</h3>

        <p className="mt-3 leading-7 text-gray-700">
          Worked on a full-stack collaboration platform combining features of
          LinkedIn and Slack. The system includes a Community module for
          networking and discussions, and a Workspace module for company-level
          collaboration across projects, departments, and teams.
        </p>

        {/* Contribution List */}
        <ul className="mt-4 list-disc pl-6 space-y-2 text-gray-700">
          <li>
            <b>User Verification & Access Control:</b> Document upload, admin
            approvals, invitation onboarding, and permission-level handling for
            Community and Workspace.
          </li>
          <li>
            <b>Workspace & Company Management:</b> Implemented company creation,
            departments, teams, employee mapping, and user
            activation/deactivation.
          </li>
          <li>
            <b>Admin Console:</b> Built modules for Companies, Employees,
            Departments, and Workspace settings with Super Admin capabilities.
          </li>
          <li>
            <b>Community Module:</b> Job postings, feed, reactions, and access
            rules for public/private company posts.
          </li>
          <li>
            <b>Reports & Ticketing System:</b> Ticket categories, creation,
            assignment, resolution workflows, and admin controls.
          </li>
          <li>
            <b>MongoDB Aggregations:</b> Designed and optimized pipelines
            (lookup, unwind, group, projection) to fetch employees, departments,
            workspace resources, posts, tickets efficiently—improving
            performance by **40%**.
          </li>
        </ul>

        <p className="mt-4 text-gray-700">
          <b>Tech Stack:</b> C#, .NET Core, MongoDB, React.js, Tailwind CSS, Ant
          Design, TypeScript, Git, Postman, Swagger.
        </p>
      </section>
    </div>
  );
};

export default Portfolio;
