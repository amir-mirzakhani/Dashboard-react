import React from "react";

function Accordion({title , list}) {
  return (
    <>
      <div className="accordionBox">
        <h6>{title}</h6>
        <div className="">
          <i class="bi bi-phone"></i>
          <i class="bi bi-slack mx-4"></i>
          <i class="bi bi-envelope-open"></i>
        </div>
      </div>
      <div>
        <ul className="listAccordian">
          {list}
        </ul>
      </div>
    </>
  );
}

export default Accordion;
