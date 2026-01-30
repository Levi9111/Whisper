Previous mobile commits (before merging):
1897808 fix: remove nested git, add mobile to main repo
3d76d55 Merge pull request #12 from Levi9111/Login-page-Animation
f49b62e feat: Enhance Auth and Profile screens with animated orbs and user details, add expo-blur dependency
0c13879 Merge pull request #11 from Levi9111/cahts-tab
a961526 feat: Implement chat functionality with loading and error states, add ChatItem and EmptyUI components
fc50702 Merge pull request #10 from Levi9111/auth-sync-mobile
f49e3ef refactor: Use authenticated API client and explicitly type user response for auth callback.
5ef960f refactor: Reimplement API client with `axios.ts` for improved authentication and Sentry error handling, updating dependencies and build configurations.
bf7e4e8 Merge pull request #9 from Levi9111/socket-io-setup
2a80771 fix: Correct socket connection check, update log messages, and add timeout for socket error handler cleanup.
190077f feat: socet-io setup
dae4246 Merge pull request #7 from Levi9111/mobile-auth-setup
43f9461 feat: updated the social auth loading state management
24c5f2e feat:auth loading state updated
94a4398 Merge pull request #6 from Levi9111/mobile-auth-setup
85ee5e1 feat: add custom hook for social authentication using Clerk
0ca9848 Merge pull request #5 from Levi9111/rn-setup
025f26f refactor: remove unused components and hooks, integrate NativeWind for styling
72dab46 feat: add Dockerfile and .dockerignore, update server port and serve frontend in production
21a87df refactor: simplify userId handling in socket connection
aafc8ad Merge pull request #4 from Levi9111/Socket
a456432 fix: correct assignment operator for userId and ensure frontend URL is properly filtered
96fe33d feat: implement socket server initialization and enhance hello endpoint response
4c1976c Merge pull request #3 from Levi9111/routes-management
90c8b1f fix: update greeting message format in hello endpoint
c3b5274 feat: add validation for participant ID and prevent self-chat creation in getOrCreateChat
7a6200e feat: implement chat, message, and user controllers with corresponding routes
499e559 Merge pull request #2 from Levi9111/auth-routes-controllers
e767c99 fix: add unauthorized response for missing userId and improve error handling in authController chore: update .gitignore to include dotenv environment variable files
44e6b8b feat: implement authentication routes and integrate Clerk for user management
0a811dc Merge pull request #1 from Levi9111/db-setup
a906d55 fix: update IUser interface to make avatar a required field
6bf7701 feat: set up backend server with Express and MongoDB integration
7c52f9f Initial Commit
