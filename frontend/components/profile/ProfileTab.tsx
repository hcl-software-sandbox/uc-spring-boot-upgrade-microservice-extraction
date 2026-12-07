import React from "react";

import Maybe from "../common/Maybe";

import NavLink from "../common/NavLink";
import { usePageDispatch } from "../../lib/context/PageContext";

const ProfileTab = ({ profile, isUser = false }) => {
  const setPage = usePageDispatch();
  return (
    <ul className="nav nav-pills outline-active">
      <li className="nav-item">
        <NavLink
          href="/profile/[pid]"
          as={`/profile/${encodeURIComponent(profile.username)}`}
        >
          <span onClick={() => setPage(0)}>My Articles</span>
        </NavLink>
      </li>
      <li className="nav-item">
        <NavLink
          href="/profile/[pid]?favorite=true"
          as={`/profile/${encodeURIComponent(profile.username)}?favorite=true`}
        >
          <span onClick={() => setPage(0)}>Favorited Articles</span>
        </NavLink>
      </li>
      <Maybe test={isUser}>
        <li className="nav-item">
          <NavLink
            href="/profile/[pid]?bookmark=true"
            as={`/profile/${encodeURIComponent(profile.username)}?bookmark=true`}
          >
            <span onClick={() => setPage(0)}>Bookmarked</span>
          </NavLink>
        </li>
      </Maybe>
    </ul>
  );
};

export default ProfileTab;
