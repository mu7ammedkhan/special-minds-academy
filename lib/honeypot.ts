// The anti-spam field a person never sees: bots fill every input, people don't.
//
// Its name must not look like anything a browser or password manager would
// autofill. It used to be "company_website", and Safari/Chrome contact autofill
// filled it (Company), so real students were turned away as bots — the
// checkout said "Something went wrong" and enquiries, sign-ups and reset
// requests were silently dropped. Nothing in this name or its label matches an
// autofill heuristic (name, company, organisation, website, url, email, phone,
// address).
export const HONEYPOT_FIELD = "sm_hp_trap";
