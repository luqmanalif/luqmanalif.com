// ----------  GAS Check — sewing calculator settings  ----------
// Everything a non-technical editor needs to change lives here.
//
// 1) emailEndpoint — where the email form POSTs { email } as JSON.
//    Leave "" to run in local-test mode: the email is stored in this browser's
//    localStorage and nothing is sent. Good for testing the funnel end to end.
//    Options once the site has traffic (all have free tiers):
//      Formspree   https://formspree.io/f/<id>
//      Buttondown  https://api.buttondown.com/v1/subscribers
//      Kit         https://api.convertkit.com/v3/forms/<id>/subscribe
//      Worker      your own /api/subscribe
window.GAS_CONFIG = {
  emailEndpoint: "",
  emailListName: "sewing-checklist",

  // 2) Affiliate links. These are plain merchant URLs until the programs are
  //    approved — replace each with the tracking link once approved:
  //      Sewing Machines Plus (Awin 10%)
  //      AccuQuilt (Awin, up to 12%, 60-day cookie)
  //      Amazon Associates (fallback, 4.5% on kitchen)
  //    Every link is rendered with rel="sponsored nofollow noopener".
  links: {
    machine: {
      url: "https://sewingmachinesplus.com/",
      label: "Sewing Machines Plus — machine + accessories",
      note: "up to 10% back"
    },
    serger: {
      url: "https://www.accuquilt.com/",
      label: "AccuQuilt — cutting systems & dies",
      note: "60-day cookie"
    },
    starter: {
      url: "https://www.amazon.com/",
      label: "Amazon — thread, needles, bobbin kit",
      note: "the cheap fix"
    }
  }
};
