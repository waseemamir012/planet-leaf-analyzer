import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType
import com.kms.katalon.core.model.FailureHandling as FailureHandling
import com.kms.katalon.core.configuration.RunConfiguration as RunConfiguration

// Helper: create a TestObject from a CSS selector inline (no Object Repository needed)
def css(String selector) {
    def obj = new TestObject('inline_' + selector.replaceAll('[^a-zA-Z0-9]', '_'))
    obj.addProperty('css', ConditionType.EQUALS, selector, true)
    return obj
}

// Helper: create a TestObject from an XPath expression inline
def xp(String expression) {
    def obj = new TestObject('inline_xpath')
    obj.addProperty('xpath', ConditionType.EQUALS, expression, true)
    return obj
}

// 1. Open browser and navigate to local server
WebUI.openBrowser('')
WebUI.setViewPortSize(1280, 800)
WebUI.navigateToUrl('http://localhost:5000/')
WebUI.waitForPageLoad(5)

// 2. Click Login button in nav
WebUI.comment('Clicking Login button in nav')
WebUI.waitForElementPresent(xp("//button[contains(text(),'Login')]"), 10)
WebUI.click(xp("//button[contains(text(),'Login')]"))

// 3. Fill login form
WebUI.comment('Filling login form')
WebUI.waitForElementPresent(css('#loginEmail'), 5)
WebUI.setText(css('#loginEmail'), 'katalon_valid_test@example.com')
WebUI.setText(css('#loginPassword'), 'Password123')
WebUI.click(xp("//button[contains(text(),'Sign In')]"))

// 4. Wait for successful login (Logout button appears in nav)
WebUI.comment('Waiting for login to complete')
WebUI.waitForElementPresent(xp("//button[contains(text(),'Logout')]"), 10)

// 5. Navigate to Leaf Upload page
WebUI.comment('Navigating to Start Diagnosis page')
WebUI.click(xp("//button[contains(text(),'Start Diagnosis')]"))
WebUI.waitForPageLoad(5)

// 6. Select Guava radio option
WebUI.comment('Selecting Guava plant type')
WebUI.waitForElementPresent(css("input[value='guava']"), 5)
WebUI.click(css("input[value='guava']"))

// 7. Upload the sample leaf image
WebUI.comment('Uploading sample leaf image')
String projectPath = RunConfiguration.getProjectDir()
String absoluteImagePath = projectPath + '/sample_leaf.png'
WebUI.uploadFile(css('#fileInput'), absoluteImagePath)

// 8. Click Start Analysis button (appears in preview area)
WebUI.comment('Clicking Start Analysis')
WebUI.waitForElementPresent(xp("//button[contains(text(),'Start Analysis')]"), 10)
WebUI.click(xp("//button[contains(text(),'Start Analysis')]"))

// 9. Verify results appear
WebUI.comment('Waiting for analysis results')
WebUI.waitForElementPresent(css('#resultsSec'), 15)
WebUI.verifyElementPresent(css('#highestResult'), 5)

WebUI.comment('Test PASSED - Analysis results displayed successfully')
WebUI.closeBrowser()
