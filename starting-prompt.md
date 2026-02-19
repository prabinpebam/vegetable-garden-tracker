**IMPORTANT: ORIGINAL USER CREATED PROMT, DO NOT EDIT**

# Personal vegetable garden tracker app

App to track my personal vegetable garden for my own family consumption
    - Features
        - Supports the exact setup of my vegetable garden
            - I've a 15ft by 20ft plt of land in tropical Climate in Hyderabad, India
            - I want to grow local vegetalbes native to my place
        - Shows the CCTV footage of my garden (mock this for now)
            - Keeps track of watering and vegetable growth. Use image recognition   
        - Keeps track of which vegetable grown where in a visual graphical manner that reflects the layout
        - Proactive planning to give me headsup when to grow new batch and when to harvest.
        - Get additional useful tips and tricks for each type of vegetable that I grow
            - A suggestion feed of vidoes, articles that will be useful for me to maintain my garden
            - Weekly meal plan and food recipe that considers the various crops in my garden and their maturity for harvest.
        - Keeps track of weather and any special need my garden might have.



# App building guideline
## Follow the steps below
0. Create dedicated "documentation" folder to capture all documentations. Use scalable folder and file structure for all subsequent documentations.
1. Detailed research to collect and document any detail that will help designing the experience and tech architecture of this app.
2. Define details design system, tokens, variables and components
3. Support dark and light theme
4. Spec user flows and task flows in detail
5. Spec detailed layout Design, UI design, componenet design and Micro interactions.
6. Review the spec created so far, critique it, find out gaps, risks, dependencies etc and create a 1st revision doc with recommended improvements to address the issues in the spec.
7. Update all specs as per recommendation from revision 1.
8. Create a detailed imlementation plan with the updated spec.
    - It should have Gates and pass criteria
    - It should have feature implementation status tracker
    - Explicitly call out implementation principles in the plan.
9. Critique the implementation plan and improve it with recommendation.
10. Implement the app strictly as per the plan.
11. Create a proper readme file.

## Tech requirements and principles
- track using git, set up git ignore properly.
- Need electron app
- Use strict TDD with both vitest and e2e playwringt behavioral test
    - for e2e no mocking of DOM and no mock test.
    - test on actual app by launching it and simulating user behavior in the UI
    - for playwright e2e tests prevent test that mocks outcome of previous steps which will fail when we actually use the app in real.
- Strict adherance to Design system, tokens, variables and global reusable componenets. NEVER ever hardcode local style.
- Use fontawesome for icons.

# Visual theme preference
- Use warm cozy earthy vive for color theme
- Make it friendly with large rounder corner squircles.
- Use friendly font face
