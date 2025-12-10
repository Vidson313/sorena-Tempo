import React from "react";
import Footer from "./Footer";
import NavigationHeader from "./NavigationHeader";
function Home() {
  return (
    <div className="w-screen h-screen bg-black">
      <div className="w-full min-h-screen bg-black p-8">
        <NavigationHeader
          onSignUpClick={() => console.log("onSignUpClick")}
          onSearchClick={() => console.log("onSearchClick")}
        />
        <div className="w-full min-h-screen bg-black p-8 flex items-end">
          <Footer
            onNewsletterSubmit={() => console.log("onNewsletterSubmit")}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
