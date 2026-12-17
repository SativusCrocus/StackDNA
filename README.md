# StackDNA  /  Transfer cost studio

**How much would a lighter page save?** Compare two bandwidth bills using your own traffic, page weight and transfer price.

[Watch the 36-second example](https://stackdna-orcin.vercel.app/tour.mp4) · [Calculation](#calculation) · [Run locally](#run-locally)

![StackDNA showing a sample monthly saving of $153](./preview.jpg)

## Calculation
 
Choose **$ USD** or **£ GBP** beside Traffic model. Each currency keeps its own rate while the tab is open. Switching currencies does not convert prices. Replace the sample rate with the amount on your bill.

The tour follows a shop paying £0.07 per GB. Shrinking a 3 MB page to 1.8 MB saves £126 a month at 1.5 million views. A £250 project breaks even in about two months. With only a 5% reduction, the same project ends year one £61 behind. Enter a one-off cost to compare both outcomes.


![Animated data flow from traffic inputs through browser calculations to CSV](./flow.svg)

At 1.5 million monthly views, a 3 MB page transfers 4,500 decimal GB. At $0.085 per GB, the monthly charge is $382.50. Cutting page weight by 40% saves **$153 per month**.

| Input | What to use |
| --- | --- |
| Views | Monthly page loads, including repeat visits |
| MB per view | Average billable transfer after caching |
| Reduction | Share of transferred bytes you expect to remove |
| USD or GBP per GB | Your flat transfer rate, including rates above 0.30 |
| Free GB per month | Remaining monthly allowance available to this traffic |

Subtract the allowance separately from each monthly usage figure, flooring both at zero. Multiply the difference in billable GB by the rate. The tour assumes zero free GB.

Annual mode multiplies one month by twelve. Compare the CSV with your provider invoice before budgeting. Minimum commitments, allowances, taxes and volume tiers can change the outcome.

## Run locally

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and open [localhost](http://127.0.0.1:8000).

The static edition uses plain HTML, CSS and JavaScript. Inputs stay in memory. The browser generates the CSV on demand. No account, API key, domain probe or billing integration is included.

## Verify a change

1. Reset the studio and check the monthly saving is $153.00.
2. Set reduction to 70% and select Annual. Confirm $3,213.00 saved against $4,590.00.
3. Export CSV and check the revised cost is $1,377. Set reduction to zero and confirm savings disappear.
