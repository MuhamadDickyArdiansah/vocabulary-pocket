import { Flame, Search, Wallet } from "lucide-react";

export default function home() {
  return (
    <div>
      <div className="page-container">
        <div>
          <h1>Good Morning!</h1>
          <p>What Word did you learn today?</p>
        </div>

        <div>
          <div className="flex justify-between items-center py-1 px-2 shadow rounded-2xl">
            <div className="flex gap-2">
              <Search />
              <input
                className=" focus:ring-0 outline-0"
                type="text"
                placeholder="Type a word..."
              />
            </div>

            <a href="" className="p-2 bg-blue-500 rounded-xl text-white">
              Look up
            </a>
          </div>
        </div>

        {/* your pocket */}

        <div className="p-4 shadow rounded-2xl flex items-center">
          <div>
            <Wallet size={32} />
          </div>
          <div>
            <h3>Your Pocket</h3>
            <h3>0</h3>
            <h3>Words Coolected</h3>
          </div>
        </div>

        {/* s */}
        <div className="grid grid-cols-3 gap-5">
          <div className="shadow flex flex-col rounded-2xl p-3 justify-center items-center">
            <Flame />
            <span>1</span>
            <p>day streak</p>
          </div>

          <div className="shadow flex flex-col rounded-2xl p-3 justify-center items-center">
            <Flame />
            <span>1</span>
            <p>day streak</p>
          </div>

          <div className="shadow flex flex-col rounded-2xl p-3 justify-center items-center">
            <Flame />
            <span>1</span>
            <p>day streak</p>
          </div>
        </div>

        {/* pack */}
        <div></div>
      </div>
    </div>
  );
}
