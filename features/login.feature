Feature: Login

  Scenario: Successful login
    Given I navigate to the login page
    When I enter valid credentials
    Then I should see the main page

  Scenario: Unsuccessful login with invalid NIK
    Given I navigate to the login page
    When I enter invalid NIK
    Then Login should fail

  Scenario: Unsuccessful login with invalid Password
    Given I navigate to the login page
    When I enter invalid Password
    Then Login should fail

  Scenario: Unsuccessful login with invalid NIK and Password
    Given I navigate to the login page
    When I enter invalid NIK and Password
    Then Login should fail