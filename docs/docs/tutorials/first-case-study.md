---
myst:
  html_meta:
    "description": "Run the demo of Case Study for Plone, add an organization, and publish a case study of it."
    "property=og:description": "Run the demo of Case Study for Plone, add an organization, and publish a case study of it."
    "property=og:title": "Your first case study"
    "keywords": "Plone, Volto, case study, tutorial, demo"
---

# 🚀 Your first case study

In this tutorial, you run the demo site of this repository, add an organization, and publish a case study of it.
It takes about fifteen minutes, most of it spent installing.

## ✅ Before you start

You need the tools of a Plone development environment: [uv](https://docs.astral.sh/uv/), Node.js 24 with pnpm, GNU Make, Git, and [jq](https://jqlang.org/).
{doc}`plone:install/create-project-cookieplone` lists them, with the commands to install them.

## 📥 Get the code and install it

Clone the repository, and install the backend and the Volto frontend.

```shell
git clone https://github.com/collective/collective.casestudy.git
cd collective.casestudy
make install
```

## 🔥 Start the servers

Create the site, with the example content of the add-on.

```shell
make backend-create-site
```

Start the backend, at `http://localhost:8080`.

```shell
make backend-start
```

In a second shell, start the Volto frontend, at `http://localhost:3000`.

```shell
make volto-start
```

Open `http://localhost:3000`, and log in as `admin`, with the password `admin`.

## 🏢 Add an organization

Organizations are the companies, universities, and public bodies that run a Plone site.

1.  Select {guilabel}`Add` in the toolbar, then {guilabel}`Organization`.
2.  Enter its title, such as `Plone Foundation`, its industry, its size, and its country.
3.  Select {guilabel}`Save`.

To show its logo, add an image inside the organization, and choose it as the {guilabel}`Preview image` of the organization.

## 🗂️ Add a case study

1.  Go back to the home page, select {guilabel}`Add`, then {guilabel}`Case Study`.
    The new case study starts with three blocks: its title, its description, and the {guilabel}`Case Study Metadata` block.

    ```{image} /_static/screenshots/volto-add-case-study.png
    :alt: The add form of a case study in Volto, with the title, the description, and the Case Study Metadata block.
    ```

2.  Enter the title and the description of the project.
3.  In the sidebar, select the {guilabel}`Document` tab, and fill in the website, the industry, the country, the start date, the usage, and the Plone versions of the project.
4.  In {guilabel}`Organizations`, choose the organization you added.
5.  Select {guilabel}`Save`.

The case study shows the Case Study Metadata block, with the organization, the industry, the country, and the other facts of the project.

```{image} /_static/screenshots/volto-case-study.png
:alt: The case study in Volto, with the screenshot of the site, and its metadata below it.
```

## 🃏 See it from the organization

Open the organization.
At the foot of its page, the case study appears as a card.

```{image} /_static/screenshots/volto-organization.png
:alt: The organization in Volto, with its logo, address, industry, and its case study as a card.
```

## 🎉 What you learned

You ran the demo site, added an organization, and published a case study of it.
Next, {doc}`/how-to-guides/edit-the-vocabularies` shows how to change what editors choose from, and {doc}`/how-to-guides/configure-the-metadata-block` how to change what the block shows.
