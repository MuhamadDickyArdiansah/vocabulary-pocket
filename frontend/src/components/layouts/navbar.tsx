import { Bell, House, Bookmark, User, BookText } from "lucide-react";

export default function Navbar() {
  return (
    <div className="border-b">
      <div className="page-container flex justify-between py-2">
        <div>
          <Bell />
        </div>
        <div className="flex gap-3 ">
          <div className="flex gap-2">
            <House />
            Home
          </div>

          <div className="flex gap-2">
            <BookText />
            Dictionary
          </div>

          <div className="flex gap-2">
            <Bookmark />
            Saved
          </div>

          <div className="flex gap-2">
            <User />
            Profile
          </div>
        </div>
      </div>
    </div>
  );
}
