export default function Body() {
  return (
    <>
      <section
        className={"sec tw:py-(--sec) wrap tw:px-(--m)"}
        style={{ paddingTop: "0" }}
      >
        <div className={"grid tw:grid cols"}>
          <div className={"prose wide-8"}>
            <h2 className={"h-sub"}>{"Who is responsible"}</h2>
            <p>
              {
                "Calibro Furniture Trading FZE, licensed in Ajman Free Zone (licence 53390), with a studio at 47 Street, Jebel Ali Industrial Area, Dubai, United Arab Emirates. For anything about your data, write to "
              }
              <a className={"link"} href={"mailto:info@calibro.ae"}>
                {"info@calibro.ae"}
              </a>
              {"."}
            </p>
            <h2 className={"h-sub"}>{"What we collect"}</h2>
            <ul>
              <li>
                <strong>{"Enquiries:"}</strong>
                {
                  " the name, company, email, phone number, project details and files you send through the contact form, WhatsApp or email."
                }
              </li>
              <li>
                <strong>{"Calibro Workspace:"}</strong>
                {
                  " the account details you register, the documents you upload and the requests and bookings you make."
                }
              </li>
              <li>
                <strong>{"Website use:"}</strong>
                {
                  " this website runs no analytics and no advertising trackers, so nothing about your visit is collected beyond the standard technical logs the hosting service keeps for security."
                }
              </li>
            </ul>
            <h2 className={"h-sub"}>{"Why we use it"}</h2>
            <p>
              {
                "To reply to your enquiry, prepare quotations and run your project; to operate your Workspace account; to meet legal and accounting duties. We do not sell personal data and we do not use it for advertising."
              }
            </p>
            <h2 className={"h-sub"}>{"Who sees it"}</h2>
            <p>
              {
                "The Calibro team, and the service providers that host the website (Vercel), the Workspace (Netlify) and our email (Google Workspace), who act on our instructions. Their servers may be outside the UAE. Drawings and specifications are shared with the partner workshop producing a piece only as far as the project requires, under confidentiality."
              }
            </p>
            <h2 className={"h-sub"}>{"How long we keep it"}</h2>
            <p>
              {
                "Enquiry data is kept while the enquiry and any project arising from it are active, and afterwards for as long as UAE commercial and tax law requires us to keep contractual records. Workspace accounts are kept until you ask for them to be closed."
              }
            </p>
            <h2 className={"h-sub"}>{"Your rights"}</h2>
            <p>
              {
                "You may ask to see the personal data we hold about you, to correct it, to have it deleted where we no longer need it, to restrict or object to its use, and to withdraw a consent you have given. Write to "
              }
              <a className={"link"} href={"mailto:info@calibro.ae"}>
                {"info@calibro.ae"}
              </a>
              {"; we reply within one month."}
            </p>
            <h2 className={"h-sub"}>{"Cookies"}</h2>
            <p>
              {
                "This website sets no cookies. Calibro Workspace, a separate site, uses the sign-in storage it needs to keep you signed in."
              }
            </p>
            <h2 className={"h-sub"}>{"Changes"}</h2>
            <p>
              {
                "This policy was last updated on 9 November 2026. Changes are published on this page with the new date."
              }
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
