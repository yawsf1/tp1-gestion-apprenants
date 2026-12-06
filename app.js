function afficherMessage() {
  document.getElementById("message").textContent =
    "Application prête à être utilisée !";
}

function rechercherApprenant() {
  const terme = document.getElementById("recherche").value.trim().toLowerCase();
  const apprenants = document.querySelectorAll("#apprenants li");
  let visibles = 0;

  apprenants.forEach((apprenant) => {
    const correspond = apprenant.textContent.toLowerCase().includes(terme);
    apprenant.hidden = !correspond;
    if (correspond) {
      visibles += 1;
    }
  });

  document.getElementById("resultat-recherche").textContent = terme
    ? `${visibles} apprenant(s) trouvé(s).`
    : "";
}
