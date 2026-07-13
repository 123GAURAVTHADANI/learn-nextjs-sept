function AboutLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <h1>Welcome to the About Section!</h1>
        {children}
      </body>
    </html>
  );
}

export default AboutLayout;
