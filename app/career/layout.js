function CareerLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <h1>Welcome to the Career Section!</h1>
        {children}
      </body>
    </html>
  );
}

export default CareerLayout;
