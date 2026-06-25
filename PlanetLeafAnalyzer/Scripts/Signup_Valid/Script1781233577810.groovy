import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.model.FailureHandling as FailureHandling

// فتح المتصفح والذهاب إلى سيرفر الويب المحلي
WebUI.openBrowser('')
WebUI.setViewPortSize(1280, 800)
WebUI.navigateToUrl('http://localhost:5000/')

WebUI.comment('التحقق من أننا في الصفحة الرئيسية')
WebUI.verifyElementPresent(findTestObject('Object Repository/Home_Page/button_StartDiagnosis'), 5)

WebUI.comment('الانتقال إلى صفحة التسجيل')
WebUI.click(findTestObject('Object Repository/Home_Page/button_Join'))

WebUI.comment('تعبئة نموذج التسجيل ببيانات صالحة تلقائياً')
long timestamp = System.currentTimeMillis()
WebUI.setText(findTestObject('Object Repository/Signup_Page/input_Username'), 'kat_user_' + timestamp)
WebUI.setText(findTestObject('Object Repository/Signup_Page/input_Email'), 'katalon_valid_' + timestamp + '@example.com')
WebUI.setText(findTestObject('Object Repository/Signup_Page/input_Password'), 'SecurePass123!')

WebUI.comment('إرسال النموذج والتحقق من النتيجة')
WebUI.click(findTestObject('Object Repository/Signup_Page/button_CreateAccount'))

// الانتظار حتى يتغير شريط التنقل ويظهر اسم المستخدم وزر تسجيل الخروج
WebUI.waitForElementPresent(findTestObject('Object Repository/Home_Page/button_Logout'), 5)
WebUI.verifyElementText(findTestObject('Object Repository/Home_Page/text_UsernameGreeting'), 'Hi, kat_user_' + timestamp, FailureHandling.STOP_ON_FAILURE)

WebUI.comment('إغلاق المتصفح')
WebUI.closeBrowser()
