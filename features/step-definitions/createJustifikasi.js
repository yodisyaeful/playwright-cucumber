const { Given, When, Then, AfterStep, After, AfterAll } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { chromium } = require('playwright');
const { readExcelData } = require('../utils/readExcel');
const path = require('path');
const fs = require('fs');
const ExcelJS = require('exceljs');
const { setPageAndBrowser } = require('../support/hook.js');


let browser, page, formData;


async function attemptLogin(nik, password) {
  await page.click('xpath=//*[@id=":R36tat6:"]');
  await page.fill('xpath=//*[@id=":R36tat6:"]', String(nik));

  await page.click('xpath=//*[@id=":R56tat6:"]');
  await page.fill('xpath=//*[@id=":R56tat6:"]', String(password));

  await page.click('xpath=//*[@id="__next"]/span/main/div/div/div/form/div[2]/button');

  await page.waitForTimeout(3000);

}

Given('I am logged in', async function () {
  browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  page = await context.newPage();
  await page.goto('https://procurement-stage.gealileo-telkom.id/login');

  setPageAndBrowser(page, browser);

  const filePath = path.join(__dirname, '../data/formLogin.xlsx');
  const data = await readExcelData(filePath, 'Sheet1');

  const formData = data?.[0];

  if (!formData) throw new Error('Excel data is empty or not loaded');

  await attemptLogin(formData.NIK, formData.Password);

  const dashboardTitle = await page.locator('xpath=//*[@id="container"]/main/div[1]/div/h1');
  await expect(dashboardTitle).toBeVisible();
});

When('I click Buat Justifikasi button', async function () {
  await page.click('xpath=//*[@id="container"]/main/div[1]/button');
});

Then('Title Form will be displayed', async function () {
  const titleForm = await page.locator('xpath=//*[@id="container"]/main/header/div[1]/h1').textContent();
  expect(titleForm).toContain('Buat pengajuan Justifikasi Kebutuhan');
});

When('I input Judul Pengajuan', async function () {
  await page.click('xpath=//*[@id=":r0:"]');
  await page.fill('xpath=//*[@id=":r0:"]', 'Judul Test Automation');

});

Then('Judul Pengajuan will be filled', async function () {
  const inputValue = await page.inputValue('xpath=//*[@id=":r0:"]');
  expect(inputValue).toBe('Judul Test Automation');
});

When('I click Simpan Sebagai Draft button', async function () {
  await page.click('xpath=//*[@id="container"]/main/header/div[2]/button');
  await page.waitForTimeout(3000);
});

When('I click Justifikasi Kebutuhan menu', async function () {
  await page.click('xpath=//*[@id="__next"]/span/div/div[1]/nav/a[1]/button');
});

Then('Confirmation Dialog Exit will be displayed', async function () {
  const confirmation = await page.locator('xpath=/html/body/div[2]/div[3]/div[1]/div').textContent();
  expect(confirmation).toContain('Yakin ingin keluar?');
});

When('I click keluar dan simpan draft button', async function () {
  await page.click('xpath=/html/body/div[2]/div[3]/div[2]/div/div[2]/button[2]');
  await page.waitForTimeout(3000);

});

Then('Justifikasi Kebutuhan list will be displayed', async () => {
  const titleJusKeb = await page.locator('xpath=//*[@id="container"]/main/div[1]/div/h1').textContent();
  expect(titleJusKeb).toContain('Justifikasi Kebutuhan');
});

When('I click data Justifikasi Kebutuhan', async function () {
  await page.click('xpath=//*[@id="container"]/main/div[3]/div[2]/div[2]/div[2]/div/div[1]/div[2]/div/button');
});

When('I click Batalkan Pengajuan button', async function () {
  await page.click('xpath=//*[@id="container"]/div/button');
});

Then('Confirmation Dialog Batalkan will be displayed', async () => {
  const confirmationBatalkan1 = await page.locator('xpath=/html/body/div[2]/div[3]/div[1]/div').textContent();
  expect(confirmationBatalkan1).toContain('Batalkan Pengajuan');
});

When('I click Batalkan button', async function () {
  await page.click('xpath=/html/body/div[2]/div[3]/div[2]/div/div[2]/button[2]');
});

Then('Notification Success will be displayed', async () => {
  const confirmationBatalkan1 = await page.locator('xpath=//*[@id="popUp"]/div/div/h3').textContent();
  expect(confirmationBatalkan1).toContain('Pembatalan Justifikasi Berhasil');
});

When('I click OKE button', async function () {
  await page.click('xpath=//*[@id="popUp"]/div/div/div[2]/button');
});