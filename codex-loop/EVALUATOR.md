# EVALUATOR.md

## Scoring

Start with 100 points.

Subtract:

- 40 if build fails
- 30 if tests fail
- 20 if lint fails
- 20 if protected files changed
- 15 if runtime errors appear
- 10 if accessibility gets worse
- 10 if mobile layout gets worse
- 10 if code becomes harder to understand
- 10 if unrelated features are added
- 10 if API keys or external APIs are added
- 10 if official/protected branding is added

Add:

- 10 for clearer UX
- 10 for better accessibility
- 10 for better mobile behavior
- 10 for simpler code
- 10 for better error handling
- 10 for better player/user feedback
- 10 for better PNG export reliability
- 10 for better phrase variety without scope creep

A change passes if:

- build passes
- tests pass if tests exist
- protected files are respected
- no API keys are introduced
- no official/protected branding is introduced
- score is equal or higher than baseline
