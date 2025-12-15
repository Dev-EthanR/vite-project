import React from "react";

const Content = () => {
  return (
    <main className="text-left px-8 py-4 text-white">
      <div className="mb-4">
        <h2 className="mb-1">About</h2>
        <p className="text-primary-text text-[0.64rem] leading-4">
          I am a frontend developer with a particular interest in making things
          simple and automating daily tasks. I try to keep up with security and
          best practices, and am always looking for new things to learn.
        </p>
      </div>
      <div>
        <h2 className="mb-1">Interests</h2>
        <p className="text-primary-text text-[0.64rem] leading-4">
          Food expert. Music scholar. Reader. Internet fanatic. Bacon buff.
          Entrepreneur. Travel geek. Pop culture ninja. Coffee fanatic.
        </p>
      </div>
    </main>
  );
};

export default Content;
