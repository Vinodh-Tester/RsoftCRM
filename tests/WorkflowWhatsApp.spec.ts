import { test } from "@playwright/test";
import testdata from "../data/testdata.json";
import { login } from "../utils/login";
import { CreateWorkflowPage } from "../pages/CreateWorkflow";
import { Menulist } from "../utils/Menulist";
import { clickMenu } from "../utils/Dashboard";

test('Workflow WhatsApp', async ({ page }) => {
  test.setTimeout(600000);

  const flow = new CreateWorkflowPage(page);
  const Updateentity = new CreateWorkflowPage(page);
  const records = testdata as Array<Record<string, unknown>>;

  await login(page, 'RSAUTOMATION', 'rsoft', 'RSoft@2026');

  await Updateentity.ProfileIcon1(page);
  await Updateentity.goToCRMSettings(page);
  await Updateentity.OtherSettings(page);
  await Updateentity.clickWorkflow(page);
  await Updateentity.CreateWorkflowbtn(page);
  await Updateentity.SelectModule(page, 'Leads');
  await Updateentity.WorkflowName(page);
  await Updateentity.WorkflowNextbtn();

  //Condition Section
  await Updateentity.AllConditionsbtn(page);
  await Updateentity.selectDropdownValue(page, 'Assigned To');
  await Updateentity.selectOperator(page, 'is');
  await Updateentity.WorkflowNextbtn();

  //Add Task
  await Updateentity.AddtoDo(page);
  await Updateentity.selectTask(page, 'WhatsApp');

  //WhatsApp Pop-up
  await Updateentity.TaskTitle();
  await Updateentity.Recepients('(Leads) Leads: (Mobile Phone)');
  await Updateentity.Selectprovider();
  await Updateentity.Selecttemplate();
  //await Updateentity.AddfieldWhatsApp('(Leads) Mobile Phone');
  //await Updateentity.WhatsAppMessage('Test WhatsApp Message');
  await Updateentity.TaskSavebtn();
  await Updateentity.toggleRowSwitch('');
  await Updateentity.Submitbtn();
  await flow.lastWorkFlowtoggle();

  //Create Record
  await clickMenu(page);
  await Menulist(page, 'Leads');
  await flow.addLead();
  await flow.fillCurrentModuleFields(0);
  await flow.saveBtn();

  //Update Captured
  await flow.UpdateDateandTime();
  await flow.UpdateCaptured('Update Captured :');

  //Edit Workflow
  await Updateentity.ProfileIcon1(page);
  await Updateentity.goToCRMSettings(page);
  await Updateentity.OtherSettings(page);
  await Updateentity.clickWorkflow(page);
  await flow.clickEditIcon();
  await flow.Untilthefirstcondition();
  await Updateentity.WorkflowNextbtn();
  await Updateentity.WorkflowNextbtn();
  await Updateentity.Submitbtn();

  //  Create New Record
  await clickMenu(page);
  await Menulist(page, 'Leads');
  await flow.addLead();
  await flow.fillCurrentModuleFields(records.length > 1 ? 1 : 0);
  await flow.saveBtn();

  await page.reload();

  await flow.UpdateDateandTime();
  await flow.UpdateCaptured('Update Captured :');

  await flow.Editrecord();
  await flow.AssignDropDown();
  await flow.saveBtn();

  await flow.UpdateDateandTime();
  await flow.UpdateCaptured('Update Captured:');

  //  Edit & Save Again
  await flow.Editrecord();
  await page.waitForLoadState('networkidle');
  await flow.saveBtn();

  // Update Captured
  await flow.UpdateDateandTime();
  await flow.UpdateCaptured('Update Captured:');

  // Every Time Record Save
  await Updateentity.ProfileIcon1(page);
  await Updateentity.goToCRMSettings(page);
  await Updateentity.OtherSettings(page);
  await Updateentity.clickWorkflow(page);
  await flow.clickEditIcon();
  await flow.Everytimetherecordsave();
  await Updateentity.WorkflowNextbtn();
  await Updateentity.WorkflowNextbtn();
  await Updateentity.Submitbtn();

  //  Create Record
  await clickMenu(page);
  await Menulist(page, 'Leads');
  await flow.addLead();
  await flow.fillCurrentModuleFields(0);
  await flow.saveBtn();

  await page.reload();

  await flow.UpdateDateandTime();
  await flow.UpdateCaptured('Update Captured:');

  //  Edit Same Record
  await flow.Editrecord();
  await page.waitForLoadState('networkidle');
  await flow.saveBtn();

  await flow.UpdateDateandTime();
  await flow.UpdateCaptured('Update Captured');

  // Every Time Record Modified
  await Updateentity.ProfileIcon1(page);
  await Updateentity.goToCRMSettings(page);
  await Updateentity.OtherSettings(page);
  await Updateentity.clickWorkflow(page);
  await flow.clickEditIcon();
  await flow.Everytimerecordmodified();
  await Updateentity.WorkflowNextbtn();
  await Updateentity.WorkflowNextbtn();
  await Updateentity.Submitbtn();

  await clickMenu(page);
  await Menulist(page, 'Leads');
  await flow.addLead();
  await flow.fillCurrentModuleFields(records.length > 1 ? 1 : 0);
  await flow.saveBtn();

  await flow.UpdateDateandTime();
  await flow.UpdateCaptured('Update Captured');

  //  Edit & Save
  await flow.Editrecord();
  await page.waitForLoadState('networkidle');
  await flow.saveBtn();

  await flow.UpdateDateandTime();
  await flow.UpdateCaptured('Update Captured');
});
