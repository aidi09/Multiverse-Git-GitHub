/* ==========================================================================
   Multiverse Git & GitHub — Complete 25-Command Grimoire & Infinity Stone Dataset
   Author: Kamal Aidi
   ========================================================================== */

const commandsData = [
  // CHAPTER 01: Suit Calibration & Identity (Pages 1–3)
  {
    phase: 1,
    chapterLabel: "CHAPTER 01 • DIAGNOSTICS",
    title: "Check if Git is Installed",
    commands: ["git --version"],
    hero: "Iron Man & J.A.R.V.I.S.",
    scenario: "Running a pre-flight Stark HUD diagnostic to confirm J.A.R.V.I.S. core protocols are online before launching into battle.",
    why: "Confirms the Git binary is installed and accessible in your terminal PATH so no downstream repository commands fail.",
    stepNote: "Non-destructive system check: prints the active Git release number without touching any files.",
    terminal: "$ git --version\ngit version 2.45.0.earth616"
  },
  {
    phase: 1,
    chapterLabel: "CHAPTER 01 • AVENGERS ID",
    title: "Tell Git Who You Are",
    commands: [
      'git config --global user.name "Your Name"',
      'git config --global user.email "you@example.com"'
    ],
    hero: "J.A.R.V.I.S. // S.H.I.E.L.D. Clearance",
    scenario: "Registering your official Avengers biometric badge so every suit upgrade carries your verified cryptographic signature.",
    why: "Every Git commit embeds an immutable author name and email so teammates on GitHub know who engineered each change.",
    stepNote: "Writes your identity once to ~/.gitconfig so every local repository inherits it automatically.",
    terminal: '$ git config --global user.name "Tony Stark"\n$ git config --global user.email "tony@starkindustries.com"\n[J.A.R.V.I.S.] Author identity locked globally.'
  },
  {
    phase: 1,
    chapterLabel: "CHAPTER 01 • SACRED TIMELINE",
    title: "Make main the Default Branch",
    commands: ["git config --global init.defaultBranch main"],
    hero: "Loki & The TVA Sacred Timeline",
    scenario: "Establishing Earth-616 (main) as the primary Sacred Timeline trunk before any multiverse variants start branching off.",
    why: "Aligns every new local repository with GitHub's standard 'main' branch name, preventing upstream branch mismatches.",
    stepNote: "Sets init.defaultBranch globally for all future git init executions.",
    terminal: "$ git config --global init.defaultBranch main\n[TVA] Sacred Timeline default trunk set to: main"
  },

  // CHAPTER 02: Hall of Armor Local Workflow (Pages 4–9)
  {
    phase: 2,
    chapterLabel: "CHAPTER 02 • ORIGIN STORY",
    title: "Turn a Folder Into a Repo",
    commands: ["git init"],
    hero: "Tony Stark in the Cave (2008)",
    scenario: "Transforming an ordinary cave workshop into a tracked engineering lab to forge the very first Mark I armor.",
    why: "Creates the hidden .git/ object database and HEAD pointer, giving a static folder full version history and time-travel.",
    stepNote: "Run once inside your project root folder to initialize version tracking.",
    terminal: "$ git init\nInitialized empty Git repository in /cave-workshop/mark-1/.git/"
  },
  {
    phase: 2,
    chapterLabel: "CHAPTER 02 • HUD SCANNER",
    title: "What's Going On?",
    commands: ["git status"],
    hero: "F.R.I.D.A.Y. Damage Report",
    scenario: "Scanning the Iron Man armor mid-flight to see which titanium-gold plates are modified, untracked, or staged for repair.",
    why: "Compares your working directory, staging area, and last commit so you never accidentally forget or mis-commit files.",
    stepNote: "Read-only inspection command—run it frequently before staging or committing.",
    terminal: "$ git status\nOn branch main\nChanges not staged for commit:\n  modified:   flight_stabilizers.py\nUntracked files:\n  repulsor_v2.py"
  },
  {
    phase: 2,
    chapterLabel: "CHAPTER 02 • STAGING DECK",
    title: "Stage Your Changes",
    commands: ["git add ."],
    hero: "Captain America // Quinjet Staging Deck",
    scenario: "Assembling all heroes and upgraded Vibranium gear onto the Quinjet staging bay, locking them into position before takeoff.",
    why: "Places modified and new files into the Staging Area (Index) so you can craft clean, intentional commit snapshots.",
    stepNote: "Stages all changes in the current directory and subdirectories for the next commit.",
    terminal: "$ git add .\n[QUINJET DECK] All modified & new files staged in Index."
  },
  {
    phase: 2,
    chapterLabel: "CHAPTER 02 • SAVE MILESTONE",
    title: "Save the Game (Commit)",
    commands: ['git commit -m "my first commit"'],
    hero: "Mark L Nanotech Vault",
    scenario: "Sealing a completed armor prototype into the Hall of Armor vault with a permanent SHA-1 hash and mission log.",
    why: "Creates an immutable checkpoint in repository history that you can inspect, branch from, or revert to at any time.",
    stepNote: "Snapshots everything currently in the Staging Area with a descriptive message.",
    terminal: '$ git commit -m "my first commit"\n[main 7f3a91c] my first commit\n 3 files changed, 142 insertions(+)'
  },
  {
    phase: 2,
    chapterLabel: "CHAPTER 02 • SUIT ARCHIVE",
    title: "See Your Save Points",
    commands: ["git log --oneline"],
    hero: "The Hall of Armors",
    scenario: "Walking down Tony's Malibu vault and reviewing every single suit evolution from Mark I to Mark LXXXV on one screen.",
    why: "Displays a compact, scannable list of commit hashes and messages so you can locate exact milestones for time travel.",
    stepNote: "Traverses backwards from HEAD and prints one concise line per commit.",
    terminal: "$ git log --oneline\n9e4b210 (HEAD -> main) Mark LXXXV Nanotech Complete\n4c81d02 Mark III Gold-Titanium Alloy\n7f3a91c my first commit"
  },
  {
    phase: 2,
    chapterLabel: "CHAPTER 02 • BLUEPRINT X-RAY",
    title: "See What Changed",
    commands: ["git diff", "git diff --staged"],
    hero: "Mark II vs. Mark III Icing Fix",
    scenario: "Comparing Mark II schematics against Mark III before high-altitude flight to verify the gold-titanium alloy solved icing.",
    why: "Shows exact line-by-line additions (+) and deletions (-) before committing, catching stray debug code or typos early.",
    stepNote: "Use git diff for unstaged edits and git diff --staged for changes already added to the Index.",
    terminal: '$ git diff --staged\n- alloy = "Titanium_Mk2" # Freezes at 40,000ft\n+ alloy = "Gold_Titanium_Mk3" # Icing resolved'
  },

  // CHAPTER 03: TVA Timelines & Quantum Heist (Pages 10–15)
  {
    phase: 3,
    chapterLabel: "CHAPTER 03 • TIME STONE",
    title: "Undo Changes to a File",
    commands: ["git restore zombiestory.md"],
    hero: "Doctor Strange & The Eye of Agamotto",
    scenario: "Reversing time on a bitten apple—or corrupted script—to rewind zombiestory.md cleanly back to its last committed state.",
    why: "Discards unwanted local edits in a specific file safely without disturbing any other files in your working tree.",
    stepNote: "Overwrites the working file with the clean version stored in HEAD.",
    terminal: "$ git restore zombiestory.md\n[EYE OF AGAMOTTO] zombiestory.md rewound to HEAD snapshot."
  },
  {
    phase: 3,
    chapterLabel: "CHAPTER 03 • QUANTUM REALM",
    title: "Time Travel to an Old Commit",
    commands: ["git checkout COMMIT_HASH"],
    hero: "Avengers: Endgame Time Heist",
    scenario: "Entering the Quantum Realm via Pym Particles to inspect an earlier historical snapshot like the 2012 Battle of New York.",
    why: "Lets you inspect or test older builds in a detached HEAD state without erasing any newer commits on your branch.",
    stepNote: "Replace COMMIT_HASH with a short hash from git log --oneline.",
    terminal: "$ git checkout 4c81d02\nNote: switching to '4c81d02'. You are in 'detached HEAD' state."
  },
  {
    phase: 3,
    chapterLabel: "CHAPTER 03 • RETURN HOME",
    title: "Back to the Present",
    commands: ["git switch main"],
    hero: "Quantum Tunnel Return Pad",
    scenario: "Activating your wrist GPS to snap cleanly back out of past snapshots onto the present-day Sacred Timeline (main).",
    why: "Re-attaches HEAD to the tip of main so future commits stay properly connected to your primary branch.",
    stepNote: "Restores all latest main branch files immediately.",
    terminal: "$ git switch main\nSwitched to branch 'main'\nYour branch is up to date with 'origin/main'."
  },
  {
    phase: 3,
    chapterLabel: "CHAPTER 03 • NEXUS EVENT",
    title: "Make a Branch & Jump In",
    commands: ["git branch zombieattack", "git switch zombieattack"],
    hero: "Loki // What If...? Marvel Zombies",
    scenario: "Forking an isolated alternate timeline to test a risky quantum experiment without endangering production main.",
    why: "Branches isolate experimental features or bug fixes in parallel so main always remains stable and deployable.",
    stepNote: "Creates the zombieattack branch pointer and switches HEAD onto it.",
    terminal: "$ git branch zombieattack\n$ git switch zombieattack\nSwitched to branch 'zombieattack'"
  },
  {
    phase: 3,
    chapterLabel: "CHAPTER 03 • UNITE REALITIES",
    title: "Merge Branch Into main",
    commands: ["git switch main", "git merge zombieattack"],
    hero: "Guardians of the Multiverse",
    scenario: "Bringing the verified cure and upgrades engineered in the zombieattack branch back into the Sacred Timeline.",
    why: "Integrates completed, tested feature branch commits directly into your primary main production branch.",
    stepNote: "Always switch to the target branch (main) first before running git merge.",
    terminal: "$ git switch main\n$ git merge zombieattack\nUpdating 9e4b210..c318f0a\nFast-forward | zombiestory.md | 12 ++++++++++++"
  },
  {
    phase: 3,
    chapterLabel: "CHAPTER 03 • TVA PRUNE",
    title: "Delete a Branch",
    commands: ["git branch -d zombieattack"],
    hero: "Loki & TVA Reset Charge",
    scenario: "Once the alternate timeline is merged into main, TVA agents prune the stray branch label to keep the workspace tidy.",
    why: "The safe -d flag removes obsolete branch pointers while refusing deletion if unmerged commits would be lost.",
    stepNote: "Deletes the branch label only; all merged commits remain safely inside main.",
    terminal: "$ git branch -d zombieattack\nDeleted branch zombieattack (was c318f0a)."
  },

  // CHAPTER 04: S.H.I.E.L.D. Cloud & GitHub Ops (Pages 16–25)
  {
    phase: 4,
    chapterLabel: "CHAPTER 04 • RETINA SCAN",
    title: "Log In to GitHub",
    commands: ["gh auth login"],
    hero: "Nick Fury's Biometric Vault",
    scenario: "Passing retinal and cryptographic clearance to link your local terminal directly to S.H.I.E.L.D. and GitHub servers.",
    why: "Authenticates an OAuth session token once so you can create repos, issues, and pull requests from the CLI.",
    stepNote: "Follow the interactive prompt to authenticate via browser or token.",
    terminal: "$ gh auth login\n✓ Logged in to github.com as DirectorFury (oauth_token)"
  },
  {
    phase: 4,
    chapterLabel: "CHAPTER 04 • BLACK-SITE VAULT",
    title: "Make a Private Repo on GitHub",
    commands: ["gh repo create YOUR_REPO --private"],
    hero: "Level-10 Classified S.H.I.E.L.D. Server",
    scenario: "Provisioning a top-secret encrypted cloud repository on GitHub accessible only to cleared Avengers.",
    why: "Creates a remote private cloud repository directly from your terminal without opening a browser.",
    stepNote: "Replace YOUR_REPO with your desired GitHub repository name.",
    terminal: "$ gh repo create avengers-protocol --private\n✓ Created repository DirectorFury/avengers-protocol on GitHub"
  },
  {
    phase: 4,
    chapterLabel: "CHAPTER 04 • SATELLITE UPLINK",
    title: "Connect Your Repo to GitHub",
    commands: ["git remote add origin YOUR_REPO_URL.git"],
    hero: "Veronica Orbital Satellite Link",
    scenario: "Pairing Tony's local Malibu basement server with the high-orbit Veronica satellite repository URL.",
    why: "Bookmarks your remote GitHub repository URL under the short alias 'origin' inside .git/config.",
    stepNote: "Run once per local repository to connect it to GitHub.",
    terminal: "$ git remote add origin https://github.com/user/repo.git\n[VERONICA LINK] Remote 'origin' locked."
  },
  {
    phase: 4,
    chapterLabel: "CHAPTER 04 • UPLOAD TELEMETRY",
    title: "Push It Up",
    commands: ["git push -u origin main"],
    hero: "Uploading Suit Telemetry to HQ",
    scenario: "Beaming all local commits up to the Avengers Compound cloud so every teammate has the latest build.",
    why: "Uploads local commits to GitHub and sets -u upstream tracking so future uploads only need 'git push'.",
    stepNote: "Links local main with remote origin/main on first push.",
    terminal: "$ git push -u origin main\nEnumerating objects: 9, done.\nTo https://github.com/user/repo.git\n * [new branch] main -> main"
  },
  {
    phase: 4,
    chapterLabel: "CHAPTER 04 • WAKANDA LAB",
    title: "Download a Repo",
    commands: ["git clone YOUR_REPO_URL"],
    hero: "Shuri Downloading Vision's Mind Matrix",
    scenario: "Cloning an entire remote repository down to Shuri's Wakandan lab with full commit history intact.",
    why: "Downloads all files, branches, and commits while automatically configuring 'origin' so you can push updates back.",
    stepNote: "Creates a new local project directory containing the full repository.",
    terminal: "$ git clone https://github.com/wakanda/vibranium-suit.git\nCloning into 'vibranium-suit'...\nReceiving objects: 100% (48/48), done."
  },
  {
    phase: 4,
    chapterLabel: "CHAPTER 04 • LIVE BRIEFING",
    title: "Grab the Latest",
    commands: ["git pull"],
    hero: "Bruce Banner // Helicarrier Tactical Sync",
    scenario: "Downloading teammates' latest commits from GitHub and merging them straight into your active local branch.",
    why: "Keeps your local workspace synchronized before starting new work, minimizing merge conflicts.",
    stepNote: "Combines git fetch + git merge into a single sync command.",
    terminal: "$ git pull\nUpdating 9e4b210..e82f19a\nFast-forward | gamma_shield.py | 24 ++++++++++++++++++++++++"
  },
  {
    phase: 4,
    chapterLabel: "CHAPTER 04 • 14,000,605 FUTURES",
    title: "Grab a Branch Without Merging",
    commands: ["git fetch", "git branch -a"],
    hero: "Doctor Strange Scouting Futures on Titan",
    scenario: "Inspecting every remote branch across the multiverse without altering your active local working files.",
    why: "Downloads remote branch metadata safely into read-only origin/* refs before you decide whether to merge.",
    stepNote: "git branch -a lists both local branches and remote-tracking branches.",
    terminal: "$ git fetch && git branch -a\n* main\n  remotes/origin/main\n  remotes/origin/time-heist-v2"
  },
  {
    phase: 4,
    chapterLabel: "CHAPTER 04 • MISSION TICKET",
    title: "Create an Issue",
    commands: ['gh issue create --title "Add a line" --body "Add one more line to zombiestory.md"'],
    hero: "Bruce Banner Logging a Containment Bug",
    scenario: "Filing an official mission ticket on GitHub so fellow Avengers know what bug or feature to tackle next.",
    why: "Tracks bugs, tasks, and feature proposals right alongside your repository code.",
    stepNote: "Opens a numbered GitHub Issue directly from your terminal.",
    terminal: '$ gh issue create --title "Add a line" --body "Add one more line to zombiestory.md"\nhttps://github.com/user/repo/issues/4'
  },
  {
    phase: 4,
    chapterLabel: "CHAPTER 04 • SUIT INSPECTION",
    title: "Review & Merge a Pull Request",
    commands: ["gh pr checkout 3", "gh pr merge 3 --merge"],
    hero: "Shuri Reviewing Iron Spider Upgrades",
    scenario: "Checking out Peter Parker's PR #3 locally to test his web-shooters, then approving and merging into main.",
    why: "Enables hands-on local testing of Pull Requests before integrating code into production main.",
    stepNote: "Fetches PR #3 locally first, then merges it cleanly on GitHub.",
    terminal: "$ gh pr checkout 3\n$ gh pr merge 3 --merge\n✓ Merged pull request #3 (Iron Spider Web-Shooters)"
  },
  {
    phase: 4,
    chapterLabel: "CHAPTER 04 • TOP SECRET",
    title: "Keep Secrets Off GitHub",
    commands: ['echo ".env" >> .gitignore'],
    hero: "Nick Fury Guarding the Arc Reactor Formula",
    scenario: "Placing .env inside .gitignore so Hydra spies never steal private API keys or Arc Reactor formulas.",
    why: "Prevents sensitive credentials from ever being staged, committed, or leaked into public Git history.",
    stepNote: "Appends .env to .gitignore so Git ignores it automatically.",
    terminal: '$ echo ".env" >> .gitignore\n[S.H.I.E.L.D. VAULT] .env is now invisible to git add & git push.'
  }
];

const infinityStonesData = {
  soul: {
    name: "SOUL STONE ACTIVE",
    color: "#ea580c",
    x: 90,
    y: 100,
    trail: "M 50 100 L 90 100",
    coords: "EARTH-616 // AVENGER_IDENTITY_&_VAULT",
    title: "Soul Stone // Identity & .gitignore Vault",
    summary: "Binds every commit to your true Avenger identity and shields sensitive .env secrets from ever leaking onto GitHub.",
    before: "Anonymous commits & exposed .env secrets",
    after: "Verified author badge + .env cloaked by .gitignore",
    commands: 'git config --global user.name • gh auth login • echo ".env" >> .gitignore',
    diffHeader: "diff --git a/.gitignore b/.gitignore",
    diffText: "--- a/.gitignore\n+++ b/.gitignore\n@@ -1,2 +1,4 @@\n node_modules/\n+.env\n+arc_reactor_keys.pem"
  },
  time: {
    name: "TIME STONE ACTIVE",
    color: "#059669",
    x: 220,
    y: 100,
    trail: "M 90 100 L 220 100",
    coords: "EARTH-616 // QUANTUM_COMMIT_REWIND",
    title: "Time Stone // Snapshot Rewind & Quantum Heist",
    summary: "Rewinds corrupted working files back to HEAD or transports your working tree to any historical commit hash.",
    before: "zombiestory.md corrupted with unwanted edits",
    after: "Restored cleanly to verified HEAD snapshot",
    commands: "git restore zombiestory.md • git checkout COMMIT_HASH • git switch main",
    diffHeader: "diff --git a/zombiestory.md b/zombiestory.md",
    diffText: "--- a/zombiestory.md (Corrupted Working Tree)\n+++ b/zombiestory.md (HEAD Restored)\n@@ -4,3 +4,3 @@\n- [CORRUPTED] Quantum virus breached containment!\n+ [RESTORED] Sacred Timeline stabilized by Eye of Agamotto."
  },
  mind: {
    name: "MIND STONE ACTIVE",
    color: "#d97706",
    x: 380,
    y: 100,
    trail: "M 220 100 L 380 100",
    coords: "EARTH-616 // TELEMETRY_&_DIFF_SCAN",
    title: "Mind Stone // Situational Awareness & Line Diffs",
    summary: "Reveals untracked files, staged deltas, and compact commit logs before you seal changes into history.",
    before: "Blind edits across multiple armor modules",
    after: "Line-by-line X-ray diff verified before commit",
    commands: "git status • git diff --staged • git log --oneline",
    diffHeader: "diff --git a/mark3_armor.py b/mark3_armor.py",
    diffText: '--- a/mark3_armor.py\n+++ b/mark3_armor.py\n@@ -12,2 +12,2 @@\n- hull_alloy = "Titanium_Mk2" # High-altitude icing\n+ hull_alloy = "Gold_Titanium_Mk3" # Icing solved'
  },
  reality: {
    name: "REALITY STONE ACTIVE",
    color: "#e11d48",
    x: 500,
    y: 42,
    trail: "M 220 100 C 280 100, 310 42, 380 42 L 500 42",
    coords: "VARIANT-838 // FEATURE_BRANCH_REALITY",
    title: "Reality Stone // Alternate Branch Creation & Merge",
    summary: "Creates isolated parallel realities for risky features, merges winning timelines into main, and prunes dead branches.",
    before: "Risky experiment threatening main branch stability",
    after: "Tested in zombieattack branch & merged cleanly",
    commands: "git branch zombieattack • git switch zombieattack • git merge zombieattack",
    diffHeader: "diff --git a/main b/zombieattack (Branch Delta)",
    diffText: "@@ Branch: feature/zombieattack -> main @@\n+ Added Quantum Antidote protocol\n+ Verified 0 conflicts across Sacred Timeline"
  },
  space: {
    name: "SPACE STONE ACTIVE",
    color: "#0284c7",
    x: 645,
    y: 152,
    trail: "M 380 100 C 430 100, 450 152, 510 152 L 645 152",
    coords: "ORBITAL-CLOUD // GITHUB_ORIGIN_PORTAL",
    title: "Space Stone // Instant GitHub Cloud Portals",
    summary: "Teleports commits between your local machine and GitHub's orbital servers via push, pull, fetch, and clone.",
    before: "Code trapped locally on a single machine",
    after: "Synced across GitHub origin & team workstations",
    commands: "git remote add origin • git push -u origin main • git pull • git clone",
    diffHeader: "remote: GitHub Orbital Sync (origin/main)",
    diffText: "To https://github.com/avengers/multiverse-git.git\n   9e4b210..e82f19a  main -> origin/main\n✓ Local & Remote timelines synchronized"
  },
  power: {
    name: "POWER STONE ACTIVE",
    color: "#7e22ce",
    x: 880,
    y: 100,
    trail: "M 645 152 C 780 152, 820 100, 880 100",
    coords: "EARTH-616 // PRODUCTION_RELEASE_TIP",
    title: "Power Stone // Repository Genesis & PR Ship",
    summary: "Initializes new repositories from scratch, commits staged milestones, and merges approved Pull Requests into production.",
    before: "Unstaged prototype changes on local bench",
    after: "Committed & merged into production main",
    commands: 'git init • git add . • git commit -m "..." • gh pr merge 3 --merge',
    diffHeader: "commit e82f19a (HEAD -> main, origin/main)",
    diffText: "Author: Kamal Aidi <kamalaidi999@gmail.com>\n✓ Merged Pull Request #3 into main\n 5 files changed, 284 insertions(+)"
  }
};
