import React from "react";

export default function SectionHeader({ kicker, title, subtitle, right }) {
  return (
    <div className="sectionHeader">
      <div>
        {kicker ? <div className="kicker">{kicker}</div> : null}
        <h2 className="h2">{title}</h2>
        {subtitle ? <p className="sub">{subtitle}</p> : null}
      </div>
      {right ? <div className="sectionRight">{right}</div> : null}
    </div>
  );
}
