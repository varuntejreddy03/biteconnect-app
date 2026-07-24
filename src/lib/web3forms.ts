export const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY_HERE"

export async function submitToWeb3Forms(form: HTMLFormElement) {
  const formData = new FormData(form)

  if (formData.get("access_key") === WEB3FORMS_ACCESS_KEY) {
    throw new Error(
      "Setup needed: add your free Web3Forms access key in src/lib/web3forms.ts before this form can send email. Get one instantly at https://web3forms.com",
    )
  }

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { Accept: "application/json" },
    body: formData,
  })
  const data = await res.json()
  if (!data.success) {
    throw new Error(data.message || "Something went wrong. Please try again.")
  }
  return data
}
