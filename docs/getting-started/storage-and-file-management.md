!!! topic-box ""

    #### Introduction to file management { .look-h3 }

    GIS projects are rarely self-contained. A single project can utilize dozens of shapefiles, rasters, geodatabases, each stored as a separate file on your computer. Unlike many other types of software, desktop GIS platforms don't store your data *inside* the project file and instead *reference* data files wherever they are stored on your computer. 

    Developing good file management habits now, by being consistent with where and how you store your files will save you hours of troubleshooting down the road. It is a skill that is directly applicable to real-world GIS work, and where projects often involve large teams, shared drives, and tidy project archival.

## Cloud Storage Setup

For this course, it is recommended that you keep a copy of your project data in a cloud storage system, instead of only on your computer.

!!! warning "Using ArcGIS Pro?"
    Don't open or edit ArcGIS Pro projects inside a synced folder. Work in a regular folder and copy a zipped backup to OneDrive. The ArcGIS Pro tab under [File Management in GIS](#file-management-in-gis) explains why and how.

!!! topic-box ""

    #### Benefits { .look-h3 }

    - You can access files from any computer (lab or personal)
    - Your files are automatically backed up
    - It is easy to share files for group projects

!!! topic-box ""

    #### OneDrive (Recommended for Cal Poly Students) { .look-h3 }

    For this course, it is highly recommended that you use OneDrive. For one, Cal Poly provides students with **500GB** of OneDrive storage while you are enrolled. Following the instructions below, you can use OneDrive just like any other folder on your computer, no need to open the OneDrive website in your browser.

    **Setup:**

    1. Download [OneDrive](https://www.microsoft.com/en-us/microsoft-365/onedrive/download) on your personal computer

        ![OneDrive installer on a Mac showing a successful installation](../images/getting-started-images/install-onedrive.png){ width="480" }

    2. Sign in with your Cal Poly credentials

        ![OneDrive sign-in window with a Cal Poly email address](../images/getting-started-images/sign-in-with-cal-poly.png){ width="480" }

    3. Create a folder structure for this course:

        ```
        OneDrive/
        └── GIS_Course/
            ├── Labs/
            ├── Projects/
            ├── Data/
            └── Maps/
        ```

    4. Set this folder to sync locally by right clicking the *GIS_Course* folder and selecting *Always Keep on This Device*

        ![Right-click menu in Finder with Always Keep on This Device selected](../images/getting-started-images/one-drive-always-keep-on-this-device.png){ width="480" }

    !!! tip "QGIS Tip"
        Create a folder for each QGIS project in your synced OneDrive folder. This way:
    
        - Projects are automatically backed up
        - You can pick where you left off from any computer
        - No lost work if your computer crashes!

!!! topic-box ""

    #### Alternative: Google Drive { .look-h3 }

    If not using OneDrive:

    1. Install [Google Drive Desktop](https://www.google.com/drive/download/)
    2. Create similar folder structure
    3. Note: Storage may be more limited than your Cal Poly One Drive

---
## File Management in GIS

An ArcGIS Pro project (`.aprx`) or QGIS project (`.qgz`) doesn't contain your data. It stores *paths*: directions to where each file lives on your computer. If you move, rename, or delete a file after adding it to a map, the software can no longer find it and the layer breaks.

![Diagram: a project file points to data in the same folder. When a data file is moved out of the folder, the path breaks.](../images/getting-started-images/project-paths.svg)

Two habits prevent most of these errors:

- **One folder per project.** Create it *before* you open your GIS software, and put the project file and all of its data inside.
- **Move the whole folder, never just the project file.** This applies when you switch computers, back up, or submit your work.

Choose your software:

=== "QGIS"

    !!! topic-box ""

        #### Set up your project folder { .look-h3 }

        1. In File Explorer (Windows) or Finder (macOS), go to `OneDrive/GIS_Course/Projects`.
        2. Create a folder for the project, for example `Project01`.
        3. Copy all the data for the project into that folder.
        4. In QGIS, save your project into the same folder (**Project → Save As**) before you add any layers.

    !!! topic-box ""

        #### Know the parts { .look-h3 }

        | Part | What it is |
        | --- | --- |
        | **Project file** (`.qgz`) | Your map: the list of layers, their styles, and your print layouts. Your data is not inside. |
        | **Relative paths** | QGIS records where data is *relative to the project file* (for example, `./data/roads.gpkg`). This is the default setting, and it is why a project keeps working when you move the whole folder. |
        | **Browser panel** | A file browser inside QGIS. Drag a layer from it onto the map to add it. Once you save your project, **Project Home** in this panel opens your project folder. |

        To check the path setting, go to **Project → Properties → General** and confirm that **Save paths** is set to **Relative**.

    !!! topic-box ""

        #### Fix the "Handle Unavailable Layers" message { .look-h3 }

        <!-- TODO: add a screenshot of the Handle Unavailable Layers dialog -->

        This dialog opens when QGIS can't find one or more layers in your project.

        1. If you know where the file is, select the layer, click **Browse**, and choose the file.
        2. If you aren't sure, click **Auto-Find** to have QGIS search nearby folders. This can take a while.
        3. Click **Apply changes**.

        If you already clicked **Keep Unavailable Layers**, click the warning icon next to the layer in the Layers panel to choose the file. Avoid **Remove Unavailable Layers** unless you no longer need them: it takes the layers, and their styling, out of your project.

    **QGIS documentation:** [Project files and broken paths](https://docs.qgis.org/latest/en/docs/user_manual/introduction/project_files.html) · [Browser panel](https://docs.qgis.org/latest/en/docs/user_manual/introduction/browser.html)

=== "ArcGIS Pro"

    !!! warning "ArcGIS Pro runs only on Windows"
        On a Mac, Cal Poly students can:

        - **Run it in a web browser** with Virtual Computer Labs: go to the [Cal Poly Software Hub](https://software.calpoly.edu/), search for ArcGIS Pro, and click **Virtual Computer Labs**. Before you end a session, copy your project folder to OneDrive or download it. **Anything left behind is permanently lost.**
        - **Use a campus computer**, such as the Windows workstations in Kennedy Library's Digital Scholarship Studio.

        See the library's [Access GIS Software guide](https://guides.lib.calpoly.edu/gis/ESRI) for current options, or follow the QGIS steps instead. QGIS runs on macOS.

    !!! topic-box ""

        #### Set up your project folder { .look-h3 }

        1. Create a course folder that is *not* synced to OneDrive, for example `C:\GIS_Course\Projects`.
        2. In ArcGIS Pro, create a new project, name it (for example, `Project01`), and set the location to that folder. Pro creates a `Project01` folder for you.
        3. Copy all the data for the project into the `Project01` folder.

    !!! topic-box ""

        #### Know the parts { .look-h3 }

        | Part | What it is |
        | --- | --- |
        | **Project file** (`.aprx`) | Your maps, layouts, and connections to data. Your data is not inside. |
        | **Home folder** | The folder Pro creates for the project. It holds the project file, the default geodatabase, and other project files. |
        | **Default geodatabase** (`.gdb`) | Where most tool results are saved unless you choose another location. |
        | **Catalog pane** | A file browser inside Pro. Use it to find data, add it to a map, and rename or delete it. |

        !!! tip "Manage geodatabases in the Catalog pane"
            In File Explorer, a geodatabase looks like a folder full of oddly named files. Never rename, move, or delete those files. Use the Catalog pane instead.

    !!! topic-box ""

        #### Repair broken data links { .look-h3 }

        <!-- TODO: add a screenshot of red exclamation points in the Contents pane -->

        A red exclamation point (**!**) next to a layer in the Contents pane means Pro can't find its data.

        1. Click the red exclamation point.
        2. Browse to the data in its new location, select it, and click **OK**. Pro also repairs other broken layers in the map if it finds their data in the same place.

    !!! topic-box ""

        #### Why geodatabases and OneDrive don't mix { .look-h3 }

        A file geodatabase is many small files that must stay in step with each other. ArcGIS Pro updates and locks them while you work. OneDrive uploads files one at a time, on its own schedule, so it can block Pro from saving, or leave part of the geodatabase on your computer and part in the cloud. The result can be failed tools, lost edits, or a corrupted geodatabase.

        Work outside OneDrive, and use it for backup:

        1. Save your work and close ArcGIS Pro.
        2. Zip the whole project folder.
        3. Copy the `.zip` file to OneDrive.
        4. To continue on another computer, copy the `.zip` file out of OneDrive and extract it before you open the project.

        ??? note "Using ArcGIS Pro 3.8 or later?"
            Version 3.8 added *protected access*, which makes working in OneDrive safer. It works only if an administrator has turned it on and you are signed in to OneDrive within Pro. Unless you know it is on, follow the steps above. See [Use ArcGIS Pro with OneDrive](https://doc.esri.com/en/arcgis-pro/latest/get-started/use-arcgis-pro-with-onedrive.html).

    **Esri documentation:** [Create a project](https://doc.esri.com/en/arcgis-pro/latest/help/projects/create-a-new-project.html) · [Use the Catalog pane](https://doc.esri.com/en/arcgis-pro/latest/help/projects/the-project-pane.html) · [Repair broken data links](https://doc.esri.com/en/arcgis-pro/latest/help/mapping/layer-properties/repair-broken-data-links.html) · [ArcGIS Pro and cloud storage](https://support.esri.com/en/technical-article/000025605)

---

## File Organization Best Practices

!!! topic-box ""

    #### Folder Structure { .look-h3 }

    Create a clear hierarchy:

    ```
    GIS_Course/
    │
    ├── Labs/
    │   ├── Lab01/
    │   │   ├── Data/
    │   │   ├── Lab01_Project.qgz (or .aprx)
    │   │   └── Lab01_Map.pdf
    │   ├── Lab02/
    │   └── ...
    │
    ├── Projects/
    │   ├── Project01/
    │   └── ...
    │
    ├── Data/
    │   ├── Downloaded/
    │   ├── Created/
    │   └── Reference/
    │
    └── Documentation/
        └── notes.md
    ```

!!! topic-box ""

    #### File Naming Conventions { .look-h3 }

    !!! success "Good Practices"
        - Use descriptive names: `watershed_boundary.shp` not `data1.shp`
        - No spaces: Use underscores or hyphens
        - Include dates: `fire_perimeter_2024-08-15.gpkg`
        - Lowercase is easier: `my_project` not `My_Project`

    !!! danger "Avoid"
        - Special characters: `&, *, ?, <, >`
        - Spaces in folder names
        - Very long names (> 50 characters)

---

## Troubleshooting Common Issues

<div class="grid" markdown>

!!! topic-box ""

    #### "Can't see my files" { .look-h3 }

    - Check file extensions are not hidden (Windows: View → File name extensions)
    - Ensure you're looking in the right folder
    - Files may be in Downloads instead of your project folder

!!! topic-box ""

    #### "Software crashes when opening large files" { .look-h3 }

    - Your computer may not have enough RAM
    - Try using lab computers with better specs
    - Simplify/subset your data

!!! topic-box ""

    #### "Projection errors or features not visible" { .look-h3 }

    - Check that all layers use compatible coordinate systems
    - Use "Zoom to Layer" to find your data
    - Verify the data actually has coordinate information

!!! topic-box ""

    #### "Can't install plugins (QGIS)" { .look-h3 }

    - Check internet connection
    - Go to Settings → Options → Network: Ensure proxy settings are correct
    - Try from a different network

</div>

---

!!! topic-box ""

    #### Ready to Start? { .look-h3 }

    Once your software is installed:

    1. ✅ Verify installation works
    2. ✅ Set up cloud storage
    3. ✅ Create folder structure
    4. ✅ Bookmark the [help resources](resources.md#communities-forums)

    [:octicons-arrow-right-24: Start with Topic 1: What is GIS?](../topics/01-what-is-gis.md)

---

**Need More Help?**

If you encounter installation issues, check with:

- Your university's IT help desk
- GIS lab staff
- Course instructor during office hours
