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
}

Given('I navigate to the login page', async () => {
  browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  page = await context.newPage();
  await page.goto('https://procurement-stage.gealileo-telkom.id/login');

  setPageAndBrowser(page, browser);
});

When('I enter valid credentials', async () => {
  const filePath = path.join(__dirname, '../data/formLogin.xlsx');
  const data = await readExcelData(filePath, 'Sheet1');

  const formData = data?.[0];

  if (!formData) throw new Error('Excel data is empty or not loaded');

  await attemptLogin(formData.NIK, formData.Password);

  const dashboardTitle = await page.locator('xpath=//*[@id="container"]/main/div[1]/div/h1');
  await expect(dashboardTitle).toBeVisible();
});

Then('I should see the main page', async () => {
  const titleMenu = await page.locator('xpath=//*[@id="container"]/main/div[1]/div/h1').textContent();
  expect(titleMenu).toContain('Justifikasi Kebutuhan');
});

When('I enter invalid NIK', async () => {
  const filePath = path.join(__dirname, '../data/formLogin.xlsx');
  const data = await readExcelData(filePath, 'Sheet1');

  const formData = data?.[0];
  if (!formData) throw new Error('Excel data is empty or not loaded');

  await attemptLogin(formData.FalseNIK, formData.Password);

});

When('I enter invalid Password', async () => {
  const filePath = path.join(__dirname, '../data/formLogin.xlsx');
  const data = await readExcelData(filePath, 'Sheet1');

  const formData = data?.[0];
  if (!formData) throw new Error('Excel data is empty or not loaded');

  await attemptLogin(formData.NIK, formData.FalsePassword);
});

When('I enter invalid NIK and Password', async () => {
  const filePath = path.join(__dirname, '../data/formLogin.xlsx');
  const data = await readExcelData(filePath, 'Sheet1');

  const formData = data?.[0];
  if (!formData) throw new Error('Excel data is empty or not loaded');

  await attemptLogin(formData.FalseNIK, formData.FalsePassword);
});

Then(
  'Login should fail',
  { timeout: 15000 }, // 15 detik
  async () => {
    try {
      const loginTitle = page.locator('xpath=//*[@id=":R56tat6:-helper-text"]');
      await expect(loginTitle).toBeVisible({ timeout: 5000 });

      const text = await loginTitle.textContent();
      expect(text).toContain('NIK dan Password tidak sesuai');
    } catch (error) {
      throw new Error('Case tidak valid: Pesan error "NIK dan Password tidak sesuai" tidak ditemukan');
    }
  }
);